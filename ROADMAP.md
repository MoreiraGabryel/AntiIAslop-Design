# Roadmap de etapas

Cada etapa é fechada antes da próxima começar. O objetivo não é "fazer um header", é extrair do seu gosto um conjunto de regras que a skill consiga repetir.

## Protocolo de cada etapa

1. **Levantamento** — perguntas objetivas + exemplos que você admira ou rejeita. Fica em `docs/levantamentos/<etapa>.md`.
2. **Síntese** — respostas viram regras positivas ("usar X"), negativas ("nunca Y") e tokens (medidas, cores, pesos).
3. **Geração** — 2–3 variantes da mesma etapa com o mesmo briefing, para comparação.
4. **Teste** — `benchmark/run.mjs <etapa> --audit --shoot` + leitura em 1440/768/390 e dark/light.
5. **Crítica** — você marca o que passou e o que não passou, por variante e por largura.
6. **Consolidação** — regras finais em `skill/references/<etapa>.md`, pesos em `benchmark/rubric.json`, entrada no `CHANGELOG.md`.
7. **Congelamento** — a variante aprovada vira exemplo golden; a etapa só reabre se uma etapa posterior exigir.

### Definição de pronto

- Regras positivas, negativas e checklist escritos na referência.
- 0–2 sinais estáticos, nenhum de severidade 3.
- Você diz explicitamente: "esse é o padrão".
- Exemplo golden salvo e apontado na referência.
- Nenhuma decisão pendente do tipo "decidir depois".

## Etapas

### Fase 0 — Fundações (transversais)

| # | Etapa | O que fecha | Status |
|---|-------|-------------|--------|
| 0.1 | Grid, espaçamento e container | colunas, gutters, escala de espaço, largura máxima | parcial — container 1200 + escala de 4 px (header) |
| 0.2 | Tipografia | famílias, escala, pesos, tracking, line-height | **concluído** — Geist |
| 0.3 | Cor e temas | paleta, dark/light, acentos, cores semânticas | **concluído** — base explícita |
| 0.4 | Forma e profundidade | raios, bordas, sombras, blur | **concluído** — raios 4/8/10, borda antes de sombra |
| 0.5 | Ícones e ilustração | estilo, tamanho, stroke, uso | parcial — SVG stroke 1,6 px / 16 px |
| 0.6 | Movimento | durações, easings, o que anima e o que não anima | parcial — 150/220/280 ms |
| 0.7 | Breakpoints e densidade | 390/768/1440, densidade de produto vs. marketing | parcial — 390/768/1440, colapso em 1180 |

As fundações são fechadas em paralelo. O header fechou 0.2, 0.3 e 0.4 e adiantou 0.1, 0.5, 0.6 e 0.7; o que resta dessas é consolidado quando a próxima etapa expuser o que falta (grid de conteúdo, ilustração, movimento de página e densidade de produto).

### Fase 1 — Shell

| # | Etapa | O que fecha | Status |
|---|-------|-------------|--------|
| 1.1 | Header | navegação, CTA, estados, mobile, sticky | **concluído** — v4 (golden); extensão de produto solicitada, ainda sem geração |
| 1.2 | Sidebar / navegação lateral | itens, agrupamento, colapso, estado ativo | **concluído** — 3 golden v1 Em Dia, hover nas três |
| 1.3 | Footer | colunas, links, legal, assinatura | v1 público Em Dia em crítica — etapa atual |
| 1.4 | Page header / breadcrumb | título, ações, contexto de navegação | pendente |
| 1.5 | Busca global / command palette | entrada, resultados, atalhos | pendente |

### Fase 2 — Marketing

| # | Etapa | O que fecha | Status |
|---|-------|-------------|--------|
| 2.1 | Hero | primeira dobra, proposta de valor, CTA, prova | v1 medida |
| 2.2 | Prova social | logos, depoimentos, números | pendente |
| 2.3 | Features / benefícios | agrupamento, ritmo, ícone vs. screenshot | pendente |
| 2.4 | Pricing | planos, comparação, destaque | pendente |
| 2.5 | FAQ | densidade, disclosure, copy | pendente |
| 2.6 | CTA final | repetição, peso, fricção | pendente |
| 2.7 | Blog / artigos | lista, leitura, tipografia longa | pendente |

### Fase 3 — Produto

| # | Etapa | O que fecha | Status |
|---|-------|-------------|--------|
| 3.1 | Dashboard | KPIs, gráficos, densidade, hierarquia | referência criada; levantamento RevoNest + eventos/scorecards em 2026-12-09 |
| 3.2 | Lista / tabela | colunas, densidade, ações, ordenação | pendente |
| 3.3 | Filtros e busca em lista | controles funcionais, recorte ativo, URL | pendente |
| 3.4 | Formulários | campos, validação, agrupamento, ações | pendente |
| 3.5 | Detalhe de registro | leitura, edição, histórico | pendente |
| 3.6 | Estados vazios / loading / erro | o que aparece quando não há dado | pendente |
| 3.7 | Settings / perfil | seções, permissões, salvar | pendente |
| 3.8 | Billing / planos no app | uso, limite, upgrade | pendente |
| 3.9 | Notificações / atividade | feed, agrupamento, leitura | pendente |

### Fase 4 — Fluxos

| # | Etapa | O que fecha | Status |
|---|-------|-------------|--------|
| 4.1 | Auth | login, cadastro, recuperação, erros | pendente |
| 4.2 | Onboarding | passos, progresso, pulo | pendente |
| 4.3 | Checkout | resumo, pagamento, confirmação | pendente |

### Fase 5 — Overlays e feedback

| # | Etapa | O que fecha | Status |
|---|-------|-------------|--------|
| 5.1 | Modais e drawers | quando usar cada um, foco, fechamento | pendente |
| 5.2 | Toasts, alerts e banners | severidade, duração, ação | pendente |
| 5.3 | Tooltips e popovers | gatilho, posição, conteúdo | pendente |
| 5.4 | Dropdowns e menus | itens, separadores, teclado | pendente |

### Fase 6 — Transversais de qualidade

| # | Etapa | O que fecha | Status |
|---|-------|-------------|--------|
| 6.1 | Responsivo | comportamento por faixa, não só "não quebrar" | pendente |
| 6.2 | Dark / light | paridade real, não inversão | pendente |
| 6.3 | Acessibilidade | foco, contraste, teclado, semântica | pendente |
| 6.4 | Microinterações | hover, foco, transição, redução de movimento | pendente |
| 6.5 | Conteúdo longo | markdown, docs, textos de produto | pendente |

### Fase 7 — Consolidação

| # | Etapa | O que fecha | Status |
|---|-------|-------------|--------|
| 7.1 | Build da skill | empacotar `skill/` em `build/` sem benchmark | pendente |

## Ordem de execução

`1.1 Header` → fundações reveladas (0.2, 0.3, 0.4, 0.7) → `1.2 Sidebar` → `1.3 Footer` → `1.4 Page header` → `2.1 Hero` (retomar v1) → `3.1 Dashboard` → `3.2 Lista/tabela` → `3.3 Filtros` → `3.4 Formulários` → `3.5 Detalhe` → `3.6 Estados` → `4.1 Auth` → `4.2 Onboarding` → `4.3 Checkout` → `5.x Overlays` → `6.x Qualidade` → `7.1 Build`.

A ordem pode mudar, mas nenhuma etapa fecha com decisão pendente.
