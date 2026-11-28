# Fechamento — Header

Status: **concluído em 2026-11-18**.
Base: `benchmark/components/header/outputs/v4/` · auditoria: 0 sinais nas duas fontes, sem overflow em 390.

## 1. Decisões (todas aprovadas)

| # | Item | Decisão | Status |
|---|------|---------|--------|
| 1 | Tipografia | Geist como `--font-sans`; Instrument Sans como alternativa | fechado |
| 2 | Raio | 10 px em controles, 8 px em ícones e superfícies | fechado |
| 3 | Estado ativo | Sublinhado, um destaque por vez | fechado |
| 4 | Marca | Wordmark "Norte" centralizado | fechado |
| 5 | CTA e "Entrar" | "Começar" após Blog; "Entrar" só no menu mobile | fechado |
| 6 | Tablet | Menu colapsado a partir de 1180 px | fechado |
| 7 | Tema | Esquerda, paleta quente com CTA branco, automático com memória | fechado |
| 8 | Hovers | Ícone 7%, CTA −14%, anel do avatar 2 px | fechado |
| 9 | Cor | Base explícita: neutra quente + teal + três semânticas | fechado |

## 2. Aprovações

- [x] **Card dentro de card** — painel de conciliação do hero é intencional (um único card de exemplo).
- [x] **Densidade baixa** — respiro do hero aprovado.
- [x] **Sem mudança estrutural** — v4 não pediu alteração de estrutura.

## 3. Execução

- [x] Decisões 5–14 registradas em `docs/levantamentos/header.md`.
- [x] `--font-sans: "Geist Variable", …` em `skill/tokens.css`.
- [x] Paleta explícita (neutra, teal, semânticas, interação, claro/escuro) em `skill/tokens.css`.
- [x] Paleta escura da v4 migrada para os tokens; protótipos sem valores locais nem `color-mix`.
- [x] `skill/references/header.md` com estrutura, medidas, estados, tema, mobile, acessibilidade, do/don't e checklist.
- [x] `skill/references/cores.md` com rampas, mapeamento claro/escuro, contraste medido e regras de uso.
- [x] Regressão final: 1440/768/390 + menu + tema + hovers; 0 sinais; sem overflow em 390.
- [x] `ROADMAP.md`, `README.md` e `benchmark/scores/header/` atualizados.

## 4. Critério de reabertura

A etapa só volta a ser mexida se: (a) um novo contexto exigir um sétimo caminho ou um slot de sistema diferente, ou (b) a base de cor mudar de matiz — nesse caso, refazer a tabela de contraste antes de aplicar.
