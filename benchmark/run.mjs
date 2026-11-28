// Runner do benchmark anti-ai-slop.
// Ciclo: input -> gerar página -> auditoria estática -> screenshot (1440/768/390)
//        -> crítica do usuário -> regra -> nova versão -> rodar de novo.
//
// Uso:
//   node benchmark/run.mjs <etapa>            # lista casos e status
//   node benchmark/run.mjs <etapa> --audit    # camada 1: sinais de AI slop + score
//   node benchmark/run.mjs <etapa> --shoot    # camada 2: screenshots nos 3 viewports
//   node benchmark/run.mjs <etapa> --audit --shoot
//
// A geração das páginas é feita pelo agente com a skill; este script cuida de
// validar os casos, aplicar a rubrica e capturar as telas.

import { readFile, mkdir, access, writeFile, readdir, rm } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const VIEWPORTS = [1440, 768, 390];

const [stage, ...flags] = process.argv.slice(2);
if (!stage) {
  console.error("Uso: node benchmark/run.mjs <etapa> [--audit] [--shoot]");
  process.exit(1);
}

const casesPath = join(here, "components", stage, "cases.json");
const cases = JSON.parse(await readFile(casesPath, "utf8"));

const exists = (p) => access(p).then(() => true, () => false);
const versionOf = (output) => /outputs\/(v\d+)\//.exec(output)?.[1] ?? "unversioned";

console.log(`Etapa: ${cases.stage}  |  referência: ${cases.reference}`);
for (const c of cases.cases) {
  const inputOk = await exists(join(root, c.input));
  const outputOk = await exists(join(root, c.output));
  console.log(
    `- ${c.id}  input:${inputOk ? "ok" : "FALTA"}  output:${outputOk ? "ok" : "pendente"}  status:${c.status}`
  );
}

if (flags.includes("--audit")) {
  const { auditFile } = await import("./audit.mjs");
  const byVersion = new Map();
  console.log("\nCamada 1 — auditoria estática (rubric.json)");

  for (const c of cases.cases) {
    const outPath = join(root, c.output);
    if (!(await exists(outPath))) continue;

    const report = await auditFile(outPath, { stage: cases.stage });
    const version = versionOf(c.output);
    const dir = join(here, "scores", stage, version);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, `${c.id}.json`), JSON.stringify(report, null, 2));

    console.log(
      `- ${c.id}: ${report.count} sinais (peso ${report.score}) — ${report.verdict.label}` +
        (report.flagged.length ? `: ${report.flagged.map((f) => f.id).join(", ")}` : "")
    );
    if (report.manual.length) {
      console.log(`    manual: ${report.manual.map((s) => s.id).join(", ")}`);
    }

    if (!byVersion.has(version)) byVersion.set(version, []);
    byVersion.get(version).push({
      id: c.id,
      count: report.count,
      score: report.score,
      verdict: report.verdict.label,
      flagged: report.flagged.map((f) => f.id),
      manual: report.manual.map((s) => s.id),
    });
  }

  for (const [version, entries] of byVersion) {
    const summary = {
      stage,
      version,
      generatedAt: new Date().toISOString(),
      cases: entries,
      totalSignals: entries.reduce((s, e) => s + e.count, 0),
      totalWeight: entries.reduce((s, e) => s + e.score, 0),
    };
    await writeFile(join(here, "scores", stage, version, "summary.json"), JSON.stringify(summary, null, 2));
    console.log(`  scores/${stage}/${version}/summary.json — ${summary.totalSignals} sinais no total`);
  }
}

if (flags.includes("--shoot")) {
  let playwright;
  try {
    playwright = await import("playwright");
  } catch {
    console.error("\nPlaywright não instalado. Instale com: npm i -D playwright && npx playwright install chromium");
    process.exit(1);
  }

  console.log("\nCamada 2 — screenshots (" + (cases.viewports || VIEWPORTS).join("/") + ")");
  const viewports = cases.viewports || VIEWPORTS;
  const states = cases.states || [];
  const browser = await playwright.chromium.launch();
  const shotCases = [];
  try {
    for (const c of cases.cases) {
      const outPath = join(root, c.output);
      if (!(await exists(outPath))) continue;

      const dir = join(root, "benchmark", "screenshots", stage, c.id);
      await mkdir(dir, { recursive: true });
      for (const entry of await readdir(dir)) {
        if (entry.endsWith(".png")) await rm(join(dir, entry), { force: true });
      }
      let overflow = false;

      for (const width of viewports) {
        const page = await browser.newPage({ viewport: { width, height: 900 } });
        await page.goto("file://" + outPath, { waitUntil: "load" });
        await page.screenshot({ path: join(dir, `${width}.png`), fullPage: true });
        if (width === 390) {
          overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > window.innerWidth + 1
          );
          if (overflow) console.log(`  ATENÇÃO ${c.id}: scroll horizontal em 390 px`);
        }
        await page.close();
        console.log(`screenshot ${c.id} @ ${width}px`);
      }

      const caseStates = [...states, ...(c.states || [])];
      const shotStates = [];
      for (const state of caseStates) {
        const page = await browser.newPage({ viewport: { width: state.width, height: 900 } });
        await page.goto("file://" + outPath, { waitUntil: "load" });

        // click aceita um seletor ou uma lista de seletores, na ordem
        // seletores repetidos no DOM (desktop + mobile + menu) resolvem no primeiro visível
        const clickVisible = async (selector) => {
          const loc = page.locator(selector);
          const total = await loc.count();
          for (let i = 0; i < total; i++) {
            const el = loc.nth(i);
            if (await el.isVisible()) { await el.click(); return true; }
          }
          return false;
        };
        const clicks = Array.isArray(state.click) ? state.click : state.click ? [state.click] : [];
        let missing = null;
        for (const selector of clicks) {
          if (!(await clickVisible(selector))) { missing = selector; break; }
          await page.waitForTimeout(160);
        }
        if (!missing && state.hover) {
          const loc = page.locator(state.hover);
          const total = await loc.count();
          let hovered = false;
          for (let i = 0; i < total; i++) {
            const el = loc.nth(i);
            if (await el.isVisible()) { await el.hover(); hovered = true; break; }
          }
          if (!hovered) missing = state.hover;
        }
        if (missing) {
          console.log(`  ATENÇÃO ${c.id}: estado "${state.id}" — seletor ${missing} não encontrado`);
          await page.close();
          continue;
        }

        await page.waitForTimeout(state.wait ?? 300);
        await page.screenshot({
          path: join(dir, `${state.width}-${state.id}.png`),
          fullPage: false,
        });
        console.log(`screenshot ${c.id} @ ${state.width}px (${state.label || state.id})`);
        shotStates.push(state);
        await page.close();
      }

      shotCases.push({ id: c.id, overflow, states: shotStates });
    }
  } finally {
    await browser.close();
  }

  if (shotCases.length) {
    const cards = shotCases
      .map(
        (c) => `
    <section>
      <h2>${c.id}${c.overflow ? ' <span class="warn">scroll horizontal em 390</span>' : ""}</h2>
      <div class="shots">${[
        ...viewports.map((w) => ({ file: `${w}.png`, label: `${w} px` })),
        ...c.states.map((s) => ({
          file: `${s.width}-${s.id}.png`,
          label: `${s.width} px · ${s.label || s.id}`,
        })),
      ]
        .map(
          (shot) =>
            `<figure><a href="${c.id}/${shot.file}"><img src="${c.id}/${shot.file}" alt="${c.id} — ${shot.label}"></a><figcaption>${shot.label}</figcaption></figure>`
        )
        .join("")}</div>
    </section>`
      )
      .join("\n");
    const gallery = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Screenshots — ${stage}</title>
<style>
  body { margin:0; padding:32px; font:14px/1.5 system-ui, sans-serif; background:#111; color:#eee; }
  h1 { font-size:20px; margin:0 0 24px; font-weight:600; }
  h2 { font-size:14px; font-weight:600; margin:0 0 12px; color:#bbb; font-family:ui-monospace, monospace; }
  section { margin:0 0 40px; }
  .shots { display:flex; gap:16px; align-items:flex-start; overflow-x:auto; padding-bottom:8px; }
  figure { margin:0; flex:0 0 auto; }
  img { display:block; border:1px solid #333; border-radius:4px; background:#fff; max-width:min(90vw, 1200px); height:auto; }
  figure:last-child img { max-width:390px; }
  figcaption { font-size:12px; color:#888; margin-top:6px; }
  .warn { color:#f59e0b; font-family:system-ui, sans-serif; font-weight:400; }
</style>
</head>
<body>
<h1>Screenshots — ${stage} (${new Date().toISOString().slice(0, 10)})</h1>
${cards}
</body>
</html>
`;
    await writeFile(join(root, "benchmark", "screenshots", stage, "index.html"), gallery);
    console.log(`galeria: benchmark/screenshots/${stage}/index.html`);
  }
}
