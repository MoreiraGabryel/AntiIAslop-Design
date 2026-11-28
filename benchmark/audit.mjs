// Auditoria estática de AI slop.
// Lê `benchmark/rubric.json`, aplica os detectores possíveis sem navegador e
// devolve os sinais encontrados + a lista do que exige olho humano/navegador.
//
// Uso:
//   node benchmark/audit.mjs <arquivo.html|pasta> [--json]
//   node benchmark/audit.mjs benchmark/components/hero/outputs/v1

import { readFile, readdir, stat } from "node:fs/promises";
import { join, dirname, resolve, extname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const rubric = JSON.parse(await readFile(join(here, "rubric.json"), "utf8"));

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/u;

const clean = (s) => s.replace(/\s+/g, " ").trim().slice(0, 120);

function lineOf(source, index) {
  return source.slice(0, index).split("\n").length;
}

async function cssFor(file, html) {
  const chunks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);
  for (const m of html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]*>/gi)) {
    const href = /href=["']([^"']+)["']/i.exec(m[0])?.[1];
    if (!href || /^(https?:)?\/\//.test(href)) continue;
    const path = resolve(dirname(file), href);
    try {
      chunks.push(await readFile(path, "utf8"));
    } catch {
      // CSS externo ausente: ignora.
    }
  }
  return chunks.join("\n");
}

function ruleFor(css, selectorPart) {
  const out = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(css))) {
    if (m[1].includes(selectorPart)) out.push({ selector: clean(m[1]), body: m[2] });
  }
  return out;
}

function textOf(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function headings(html) {
  return [...html.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
    level: Number(m[1]),
    text: textOf(m[2]),
    at: m.index,
  }));
}

const detectors = {
  regex({ signal, markup, css, text }) {
    const scope = signal.scope === "css" ? css : signal.scope === "text" ? text : markup;
    const flags = (signal.flags || "i").includes("g") ? signal.flags : (signal.flags || "i") + "g";
    const re = new RegExp(signal.pattern, flags);
    const hits = [];
    let m;
    while ((m = re.exec(scope)) && hits.length < 3) {
      hits.push({
        evidence: clean(scope.slice(Math.max(0, m.index - 50), m.index + m[0].length + 50)),
        confidence: "média",
      });
      if (m[0].length === 0) break;
    }
    return hits;
  },

  neon({ css }) {
    let dark = false;
    for (const m of css.matchAll(/(?:background|background-color)\s*:\s*(#[0-9a-f]{3,8})\b/gi)) {
      let hex = m[1].slice(1);
      if (hex.length === 3) hex = [...hex].map((c) => c + c).join("");
      if (hex.length < 6) continue;
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      if ((r + g + b) / 3 < 60) dark = true;
    }
    if (!dark) return [];
    const glow = /(?:text-shadow|box-shadow)\s*:[^;{}]*0\s+0\s+\d+px/i.exec(css);
    if (!glow) return [];
    return [{ evidence: clean(glow[0]), confidence: "média" }];
  },

  shadow({ css }) {
    const hits = [];
    for (const m of css.matchAll(/box-shadow\s*:\s*([^;{}]+)/gi)) {
      const value = m[1].trim();
      if (/var\(/.test(value)) continue;
      const parts = value.split(/,(?![^(]*\))/).filter((p) => /\d/.test(p));
      let worst = null;
      for (const part of parts) {
        const bare = part
          .replace(/rgba?\([^)]*\)|hsla?\([^)]*\)|#[0-9a-f]{3,8}|\binset\b/gi, " ")
          .trim();
        const nums = [...bare.matchAll(/-?\d*\.?\d+/g)].map((n) => Number(n[0]));
        if (nums.length < 3) continue;
        const blur = nums[2];
        const spread = nums[3] ?? 0;
        if (blur >= 40 || spread >= 16) worst = { blur, spread };
      }
      if (worst || parts.length >= 3) {
        hits.push({ evidence: clean(value), confidence: "alta" });
      }
      if (hits.length >= 3) break;
    }
    return hits;
  },

  eyebrow({ markup }) {
    const count = [...markup.matchAll(/class=["'][^"']*\b(?:eyebrow|kicker|overline)\b/gi)].length;
    const hs = headings(markup).length;
    if (count >= 3 || (count >= 2 && count >= hs * 0.6)) {
      return [{ evidence: `${count} eyebrows para ${hs} títulos`, confidence: "alta" }];
    }
    return [];
  },

  emoji({ markup }) {
    const hits = [];
    for (const h of headings(markup)) {
      if (EMOJI.test(h.text)) {
        hits.push({ evidence: `título: "${clean(h.text)}"`, confidence: "alta" });
      }
    }
    if (hits.length) return hits;
    const text = textOf(markup);
    if (EMOJI.test(text)) {
      const line = text.split(/\s+/).find((w) => EMOJI.test(w));
      return [{ evidence: clean(line || "emoji no corpo"), confidence: "média" }];
    }
    return [];
  },

  "heading-generic"({ markup }) {
    const re = /vendas por m[eê]s|receita por m[eê]s|vis[aã]o geral|m[eé]tricas|kpis?\b/i;
    return headings(markup)
      .filter((h) => re.test(h.text))
      .slice(0, 3)
      .map((h) => ({ evidence: `h${h.level}: "${clean(h.text)}"`, confidence: "média" }));
  },

  chips({ css }) {
    const colors = new Set();
    for (const part of ["chip", "badge", "pill", "tag"]) {
      for (const rule of ruleFor(css, part)) {
        for (const m of rule.body.matchAll(/background(?:-color)?\s*:\s*([^;]+)/gi)) {
          const color = m[1].trim();
          if (/transparent|currentcolor|var\(|none|inherit/i.test(color)) continue;
          if (/^#(?:fff|ffffff|000|000000|f[0-9a-f]{5})$/i.test(color)) continue;
          colors.add(color.toLowerCase());
        }
      }
    }
    return colors.size >= 4
      ? [{ evidence: `${colors.size} cores de fundo em chips/badges`, confidence: "média" }]
      : [];
  },

  "kpi-icon"({ markup }) {
    const hits = [];
    const re = /class=["'][^"']*\b(?:kpi|stat|metric)\b[^"']*["'][\s\S]{0,600}?<svg[^>]*>/gi;
    for (const m of markup.matchAll(re)) {
      const svg = m[0].slice(m[0].toLowerCase().lastIndexOf("<svg"));
      if (/(?:fill|stroke)\s*=\s*["'](?:#[0-9a-f]{3,8}|(?:rgb|hsl)a?\()/i.test(svg)) {
        hits.push({ evidence: clean(svg), confidence: "média" });
      }
      if (hits.length >= 3) break;
    }
    return hits;
  },

  trend({ markup }) {
    const block = /class=["'][^"']*\b(?:trend|delta|variation|positive|up)\b[^"']*["'][\s\S]{0,200}/gi;
    const hits = [];
    for (const m of markup.matchAll(block)) {
      if (/[▲↑]|\+\s?\d+(?:[.,]\d+)?\s?%|#(?:16a34a|22c55e|10b981|059669)/i.test(m[0])) {
        hits.push({ evidence: clean(m[0]), confidence: "média" });
      }
      if (hits.length >= 3) break;
    }
    return hits;
  },

  donut({ css, markup }) {
    const conic = /conic-gradient\s*\(/i.exec(css);
    if (conic) return [{ evidence: clean(conic[0]), confidence: "média" }];
    const dash = /stroke-dasharray\s*=\s*["'][^"']+["']/i.exec(markup) || /stroke-dasharray\s*:[^;{}]+/i.exec(css);
    if (dash) return [{ evidence: clean(dash[0]), confidence: "média" }];
    return [];
  },

  sparkline({ markup, css }) {
    const byClass = /class=["'][^"']*\b(?:sparkline|spark)\b/i.test(markup);
    const tinyChart = /<svg[^>]*(?:width|height)\s*=\s*["'](\d{1,3})["'][\s\S]{0,400}?<polyline/i.test(markup);
    if (byClass || tinyChart) {
      return [{ evidence: byClass ? "classe sparkline" : "svg pequeno com polyline", confidence: "média" }];
    }
    return [];
  },

  rainbow({ markup }) {
    const svgs = [...markup.matchAll(/<svg[\s\S]*?<\/svg>/gi)].map((m) => m[0]);
    const colors = new Set();
    for (const svg of svgs) {
      for (const m of svg.matchAll(/(?:fill|stroke)\s*=\s*["'](#[0-9a-f]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\))/gi)) {
        const c = m[1].toLowerCase();
        if (/none|currentcolor/i.test(c)) continue;
        colors.add(c);
      }
    }
    return colors.size >= 5
      ? [{ evidence: `${colors.size} cores distintas em SVG`, confidence: "média" }]
      : [];
  },

  insight({ markup }) {
    const hits = [];
    for (const m of markup.matchAll(/class=["'][^"']*\binsight\b[^"']*["'][\s\S]{0,500}?<\/(?:p|div|span)>/gi)) {
      hits.push({ evidence: clean(m[0]), confidence: "média" });
      if (hits.length >= 2) break;
    }
    return hits;
  },

  sidebar({ markup }) {
    const blocks = [
      ...markup.matchAll(/<aside[^>]*>([\s\S]*?)<\/aside>/gi),
      ...markup.matchAll(/<(\w+)[^>]*class=["'][^"']*\bsidebar\b[^"']*["'][^>]*>([\s\S]*?)<\/\1>/gi),
    ];
    const hits = [];
    for (const m of blocks) {
      const inner = m[1] ?? "";
      if (!/<a\s|<nav\s|<button\s/i.test(inner)) {
        hits.push({ evidence: clean(clean(m[0])), confidence: "média" });
      }
    }
    return hits;
  },

  filter({ markup }) {
    const controls = /<select\b|type=["']range["']|class=["'][^"']*\bfilter\b/i.test(markup);
    if (!controls) return [];
    const hasScript = /<script\b/i.test(markup) && /(addEventListener|onchange|oninput|function\s|=>)/i.test(markup);
    return hasScript
      ? []
      : [{ evidence: "controle de filtro sem script que o atualize", confidence: "baixa" }];
  },
};

function auditSource({ file, html, css, stage }) {
  const text = textOf(html);
  const flagged = [];
  const manual = [];
  const skipped = [];

  const seen = new Set();
  for (const signal of rubric.signals) {
    if (signal.appliesTo && stage && !signal.appliesTo.includes(stage)) continue;
    if (signal.mode === "manual") {
      manual.push(signal);
      continue;
    }
    if (signal.mode === "browser") {
      skipped.push(signal);
      continue;
    }
    const detector = detectors[signal.detector];
    if (!detector) {
      manual.push(signal);
      continue;
    }
    const hits = detector({ signal, markup: html, css, text }) || [];
    for (const hit of hits) {
      const key = `${signal.id}|${hit.evidence}`;
      if (seen.has(key)) continue;
      seen.add(key);
      flagged.push({
        id: signal.id,
        label: signal.label,
        category: signal.category,
        severity: signal.severity,
        fix: signal.fix,
        ...hit,
      });
    }
  }

  const score = flagged.reduce((sum, f) => sum + f.severity, 0);
  const verdict = rubric.scale.find((s) => flagged.length <= s.max) || rubric.scale.at(-1);
  const categoryCounts = {};
  for (const f of flagged) categoryCounts[f.category] = (categoryCounts[f.category] || 0) + 1;

  return { file, count: flagged.length, score, verdict, categoryCounts, flagged, manual, skipped };
}

async function collectHtml(path) {
  const info = await stat(path);
  if (info.isFile()) return extname(path) === ".html" ? [path] : [];
  const out = [];
  for (const entry of await readdir(path)) {
    out.push(...(await collectHtml(join(path, entry))));
  }
  return out.sort();
}

async function auditFile(file, options = {}) {
  const html = await readFile(file, "utf8");
  const css = await cssFor(file, html);
  return auditSource({ file, html, css, stage: options.stage });
}

function print(report) {
  const rel = report.file.replace(root + "/", "");
  console.log(`\n${rel}`);
  console.log(
    `  sinais estáticos: ${report.count}  |  peso: ${report.score}  |  veredito: ${report.verdict.label}`
  );
  for (const f of report.flagged) {
    console.log(`  - [${f.severity}] ${f.label} (${f.confidence}) — ${f.evidence}`);
    console.log(`      correção: ${f.fix}`);
  }
  if (report.manual.length) {
    console.log(`  manual: ${report.manual.map((s) => s.id).join(", ")}`);
  }
  if (report.skipped.length) {
    console.log(`  navegador: ${report.skipped.map((s) => s.id).join(", ")}`);
  }
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const args = process.argv.slice(2).filter((a) => a !== "--json");
  const target = args[0];
  if (!target) {
    console.error("Uso: node benchmark/audit.mjs <arquivo.html|pasta> [--json]");
    process.exit(1);
  }

  const files = await collectHtml(resolve(target));
  if (!files.length) {
    console.error("Nenhum .html encontrado.");
    process.exit(1);
  }

  const reports = [];
  for (const file of files) reports.push(await auditFile(file));

  if (process.argv.includes("--json")) {
    console.log(JSON.stringify({ generatedAt: new Date().toISOString(), reports }, null, 2));
  } else {
    for (const report of reports) print(report);
    const total = reports.reduce((s, r) => s + r.count, 0);
    console.log(`\nTotal: ${reports.length} páginas, ${total} sinais estáticos.`);
  }
}

export { auditFile, auditSource };
