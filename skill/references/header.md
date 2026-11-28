# Header

> **Fechado em 2026-11-18.** Este é o padrão da skill: use esta estrutura por padrão e só mude com motivo declarado. Tokens em `skill/tokens.css`, fontes em `skill/fonts.css`, cores em `references/cores.md`.
> Referência executável: `benchmark/components/header/outputs/v4/header-08-estados-tema/index.html`.

## Objetivo

Barra de navegação superior de site de marketing **e** de produto, com área logada e loja. Discreta, legível, com um único destaque por vez. A estrutura resolve seis caminhos, um logo central e quatro slots de sistema sem parecer congestionada.

## Anatomia

Uma linha, três zonas, logo no centro geométrico:

```
[ busca  tema ]   [ 3 links ]  NORTE  [ 3 links  CTA ]   [ carrinho  sino  engrenagem  avatar ]
```

- **Esquerda**: busca + alternador de tema. É a ponta reservada para ferramentas.
- **Centro**: 3 links · wordmark · 3 links. O logo fica no centro exato da página, nunca deslocado pelo peso dos lados.
- **Direita**: 3 links + CTA, depois carrinho, notificações, configurações e avatar.
- **Nunca** coloque o CTA colado nos ícones de sistema: o CTA pertence ao grupo de navegação, os ícones pertencem à conta/loja.

Ordem dos caminhos: 3 páginas de produto à esquerda e 3 de conteúdo à direita (`Produto, Soluções, Preços` · `Clientes, Docs, Blog`), CTA "Começar" depois de Blog. "Entrar" não fica no header desktop: vive no menu mobile.

## Medidas (1440 px)

| Elemento | Medida |
|---|---|
| Container | `max-width: 1200px`, padding lateral `--space-6` → 120 px de margem em 1440 |
| Altura da barra | **72 px** desktop · **64 px** abaixo de 1180 |
| Gap entre links | **36 px** (`--space-9`) |
| Respiro até o logo | 40 px (`padding-right`/`padding-left` nos grupos) |
| Link | 14 px, peso 500, tracking `-0.005em`, `padding: 6px 0` |
| Wordmark | 20 px, peso 620, tracking `-0.03em`, line-height 1 |
| CTA do header | altura 36 px, padding 0 16px, raio `--radius-btn` |
| Ícone de utilidade | área 32×32, raio `--radius-md`, SVG 16×16, stroke 1.6 |
| Avatar | 30×30, raio `--radius-btn`, iniciais 11 px / 650 / tracking 0.02em |
| Gap entre ícones | 6 px |
| Borda inferior | `1px solid var(--color-border)`, nada de sombra |

Espaçamento entre links é o que dá o ar premium: **menos de 32 px parece menu de app, mais de 40 px quebra o grupo**. 36 px é o padrão.

## Comportamento

- **Sticky** (`position: sticky; top: 0; z-index: 20`) com superfície própria (`--color-bg`) e borda inferior desde o topo.
- Sem blur, sem transparência sobre o hero, sem sombra ao rolar. A borda de 1 px já separa.
- Altura fixa; não encolhe ao rolar.
- Uma única ação primária (o CTA). Nunca dois botões sólidos no header.

## Estados dos links

O ativo é indicado por **sublinhado de 1,5 px** com `scaleX`, não por pill nem por fundo.

| Estado | Aparência |
|---|---|
| Normal | cor `--color-muted` |
| Ativo (`aria-current="page"`) | cor `--color-text` + sublinhado visível |
| Hover | cor sobe para `--color-text`; sublinhado cresce da esquerda |
| Hover em outro link | o sublinhado do ativo **sai de cena** — um destaque por vez |

```css
.nav a:not(.btn) {
  position: relative;
  color: var(--color-muted);
  font-size: 14px;
  font-weight: 500;
  padding: 6px 0;
  transition: color var(--dur-fast) var(--ease-out);
}
.nav a:not(.btn)::after {
  content: "";
  position: absolute;
  inset: auto 0 0 0;
  height: 1.5px;
  border-radius: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform var(--dur-base) var(--ease-out);
}
.nav a:not(.btn)[aria-current="page"] { color: var(--color-text); }
.nav a:not(.btn)[aria-current="page"]::after { transform: scaleX(1); }

@media (hover: hover) {
  .nav a:not(.btn):hover { color: var(--color-text); }
  .nav a:not(.btn):hover::after { transform: scaleX(1); }
  /* um destaque por vez: o ativo recua enquanto outro link está em hover */
  .nav:has(a:not([aria-current="page"]):hover) a[aria-current="page"]::after {
    transform: scaleX(0);
  }
}
```

Sempre dentro de `@media (hover: hover)` — no toque o sublinhado não pode ficar grudado.

## Hover dos ícones, CTA e avatar

Sem deslocamento, sem escala, sem elevação, sem sombra. Só tom e cor.

| Elemento | Normal | Hover | Token |
|---|---|---|---|
| Ícone | `muted`, fundo transparente | fundo `--color-hover` (≈7% do texto), ícone em `text` | `--color-hover` |
| Ícone pressionado | — | `--color-active` | `--color-active` |
| CTA | `--color-accent` | `--color-accent-hover` (−14%), sem mover | `--color-accent-hover` |
| CTA pressionado | — | `--color-accent-active` (−20%) | `--color-accent-active` |
| Avatar | sem anel | `outline: 2px solid var(--color-border); outline-offset: 2px` | `--color-border` |
| Linha de lista/painel | superfície | `--color-row-hover` (≈3%) | `--color-row-hover` |

```css
@media (hover: hover) {
  .icon-btn:hover { color: var(--color-text); background: var(--color-hover); }
  .btn:hover { background: var(--color-accent-hover); }
  .avatar:hover { outline-color: var(--color-border); }
  .row:hover { background: var(--color-row-hover); }
}
```

Tempos: **150 ms** para cor e fundo, **220 ms** para o sublinhado e para a linha. Nada acima de 300 ms.

## Alternador de tema (sol/lua)

Elemento funcional, não decoração. Fica na ponta esquerda junto da busca, dentro de uma área de 32 px.

- Dois SVGs stroke de 16 px sobrepostos: sol e lua.
- Mostra o **destino**, não o estado atual: **lua no claro** (o toque leva ao escuro), **sol no escuro**.
- Troca por opacidade + rotação de 45°: opacidade em 220 ms, rotação em 280 ms.
- Sem animação de "spin" contínua, sem brilho, sem gradiente no ícone.

```css
.theme-btn { position: relative; }
.theme-btn svg {
  position: absolute; top: 50%; left: 50%;
  width: 16px; height: 16px;
  transition: opacity var(--dur-base) var(--ease-out),
              transform var(--dur-slow) var(--ease-out);
}
.theme-btn .i-sun  { opacity: 0; transform: translate(-50%,-50%) rotate(-45deg) scale(.8); }
.theme-btn .i-moon { opacity: 1; transform: translate(-50%,-50%) rotate(0) scale(1); }
:root[data-theme="dark"] .theme-btn .i-sun  { opacity: 1; transform: translate(-50%,-50%) rotate(0) scale(1); }
:root[data-theme="dark"] .theme-btn .i-moon { opacity: 0; transform: translate(-50%,-50%) rotate(45deg) scale(.8); }
```

Comportamento obrigatório do JS:

1. `data-theme` **sempre materializado** no `<html>` no carregamento (nunca deixar sem atributo, senão os ícones não sincronizam).
2. Padrão: `prefers-color-scheme`. Escolha manual gravada em `localStorage` (chave `tema`).
3. Ouvinte de `matchMedia` **só** quando não há escolha manual.
4. `aria-pressed` = tema escuro ativo; `aria-label`/`title` = "Ativar tema escuro" / "Ativar tema claro".
5. Todos os botões de tema da página sincronizados (header, ações mobile e topo do menu).
6. `color-scheme` ajustado junto (scrollbar e controles nativos).
7. Transição de 220 ms em fundo, texto e borda; `prefers-reduced-motion` zera.

```js
const root = document.documentElement;
const btns = document.querySelectorAll('.js-theme');
const mq = matchMedia('(prefers-color-scheme: dark)');
let override = null;
try { override = localStorage.getItem('tema'); } catch (e) {}

function applyTheme(theme, persist) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  btns.forEach((b) => {
    b.setAttribute('aria-pressed', String(dark));
    const label = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
    b.setAttribute('aria-label', label);
    b.setAttribute('title', label);
  });
  if (persist) {
    override = theme;
    try { localStorage.setItem('tema', theme); } catch (e) {}
  }
}

applyTheme(
  override === 'light' || override === 'dark'
    ? override
    : (mq.matches ? 'dark' : 'light'),
  false
);

btns.forEach((b) => b.addEventListener('click', () =>
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true)
));

const onSystem = (e) => { if (!override) applyTheme(e.matches ? 'dark' : 'light', false); };
mq.addEventListener ? mq.addEventListener('change', onSystem) : mq.addListener(onSystem);
```

## Breakpoints

| Largura | Header |
|---|---|
| ≥ 1181 px | completo: busca/tema · 3 + logo + 3 + CTA · 4 utilidades |
| ≤ 1180 px | colapsado: menu · logo · tema · carrinho · avatar |
| 390 px | igual ao colapsado, com alvos de 34–38 px |

**Colapsa em 1180 px.** Abaixo disso os seis links encostam nos ícones; não tente manter os seis no tablet. Em 768 px o header é o colapsado — sem exceção.

## Mobile

- Barra de 64 px: botão de menu (38×38) · wordmark centralizado · tema, carrinho e avatar (34 px).
- O **CTA não fica no topo**; vive no pé do menu. "Entrar" também.
- Menu em **tela cheia** (`position: fixed; inset: 0`), fundo `--color-bg`, sem blur.
- Cabeçalho do menu: tema à esquerda, logo ao centro, fechar à direita.
- Links em 26 px / peso 550 / tracking `-0.025em`, `padding: 15px 0`, borda inferior de 1 px, com índice mono de 12 px à direita (`01`…`06`). Ativo em `--color-accent`.
- Linha de meta (Configurações, Notificações, Ajuda) em 14 px / `muted`.
- Pé: "Entrar" em 15 px e CTA de 48 px de altura, largura total.
- Abrir: trava o scroll do body (`overflow: hidden`), foca o botão de fechar, `aria-expanded="true"`. Esc fecha e devolve o foco ao botão de menu.

## Acessibilidade

- `<a class="skip">Pular para o conteúdo</a>` como primeiro elemento focável.
- `aria-current="page"` no link ativo.
- `aria-expanded` + `aria-controls` no botão de menu.
- `aria-label` em todo botão só-ícone.
- Foco visível global: `outline: 2px solid var(--color-focus); outline-offset: 2px`.
- Alvos de toque ≥ 30 px (32 no desktop, 34–38 no mobile).
- Ordem de tabulação = ordem visual.

## Do / Don't

**Faça**
- Logo no centro geométrico, grupos equilibrados dos dois lados.
- Um único CTA sólido.
- Sublinhado para o ativo; tom para o hover.
- Ícones SVG stroke de 1,6 px, 16 px, mesma família.
- Borda inferior de 1 px como separação.
- Tema sol/lua funcional, com memória e respeito ao sistema.

**Não faça**
- Emoji como ícone, logo com símbolo genérico.
- Gradiente, vidro/blur, neon ou sombra no header.
- Pill com fundo no link ativo, ou dois destaques visíveis ao mesmo tempo.
- CTA duplicado (header + hero contam como um pedido só).
- Mais de 6 caminhos no topo, ou busca que não busca.
- Hambúrguer no desktop ou seis links espremidos no tablet.
- Micro-interação que move o layout (escala, translate, elevação).

## Checklist

- [ ] Seis caminhos, logo no centro exato, CTA único.
- [ ] 72 px no desktop, 64 px colapsado, colapso em 1180 px.
- [ ] 36 px entre links; 40 px até o logo.
- [ ] Ativo com sublinhado; hover com um destaque por vez.
- [ ] Ícones com `--color-hover`; CTA com `--color-accent-hover`; avatar com anel de 2 px.
- [ ] Tema funcional: `data-theme`, memória, sistema, `aria-pressed`, `color-scheme`.
- [ ] Botão de tema acessível no header fechado **e** no menu aberto.
- [ ] 390 px sem scroll horizontal; menu em tela cheia com CTA de 48 px.
- [ ] Skip link, `aria-current`, `aria-expanded`, foco visível.
- [ ] Auditoria: 0–2 sinais, nenhum de severidade 3.
