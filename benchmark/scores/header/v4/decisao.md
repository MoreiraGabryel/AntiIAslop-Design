# Header v4 — decisão

Status: **fechado em 2026-11-18** (etapa 1.1).

## Golden

- Tipografia padrão: `header-08-estados-tema` (Geist).
- Alternativa documentada: `header-09-estados-tema-instrument` (Instrument Sans).
- Regras: `skill/references/header.md` · cores: `skill/references/cores.md`.

## Auditoria

| Caso | Sinais | Severidade máx. | Overflow 390 |
|---|---|---|---|
| `header-08-estados-tema` | 0 | — | não |
| `header-09-estados-tema-instrument` | 0 | — | não |

Aceites manuais (confirmados pelo usuário): `card-dentro-de-card` (painel único de conciliação no hero) e `densidade-baixa` (respiro do hero).

## Medições que fecharam a etapa

| Verificação | Resultado |
|---|---|
| Link em hover | sublinhado `scaleX(1)`; o ativo recua (`scaleX(0)`) |
| Fundo de ícone | `#eae9e6` no claro · `#1f1e1c` no escuro |
| CTA em hover | `#0d655f` (−14%) no claro · `#c8c6c0` no escuro |
| Avatar em hover | anel de 2 px, offset 2 px |
| Tema após reload | persiste (`localStorage: tema`) |
| Botões de tema | 3 sincronizados (`aria-pressed`, rótulo, ícone) |
| `color-scheme` | alterna com o tema |
| Contraste (claro) | texto 16,7:1 · secundário 7,3:1 · CTA 5,5:1 |
| Contraste (escuro) | texto 17,3:1 · secundário 7,7:1 · CTA 15,0:1 |
| 390 px | sem scroll horizontal; menu 358×48 de CTA |
