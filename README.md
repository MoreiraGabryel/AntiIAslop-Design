# AntiIAslop-Design

Skill pessoal de front-end para evitar visual genérico de IA e buscar um padrão de SaaS premium.

## Estrutura

| Caminho | Conteúdo |
|---------|----------|
| `skill/` | Skill em desenvolvimento: `SKILL.md`, `references/<etapa>.md`, `tokens.css` e `fonts/` |
| `benchmark/rubric.json` | Parâmetros do benchmark: 25 sinais, severidade, categoria e correção |
| `benchmark/audit.mjs` | Camada 1 — detectores estáticos de AI slop |
| `benchmark/inputs/` | Briefings de usuário usados como entrada dos casos |
| `benchmark/components/<etapa>/` | `cases.json` da etapa e `outputs/<versão>/` com as páginas geradas |
| `benchmark/screenshots/` | Screenshots em 1440, 768 e 390 px |
| `benchmark/scores/` | Resultado da auditoria por etapa e versão (`summary.json`) |
| `benchmark/run.mjs` | Orquestra status, auditoria estática e screenshots |
| `benchmark/README.md` | Camadas de teste e critério de convergência |
| `ROADMAP.md` | Etapas do sistema, protocolo e definição de pronto |
| `docs/levantamentos/` | Levantamento em andamento por etapa (não vai para o build) |
| `build/` | Skill final empacotada |
| `reference/taste-skill/` | Clone somente leitura de outra skill, usado só como referência de formato |
| `CHANGELOG.md` | Críticas visuais do usuário e as regras que geraram |

## Ciclo

input de usuário → gerar página → auditoria estática (`scores/`) → screenshot (1440/768/390) → crítica do usuário → regra em `skill/references/<etapa>.md` → `CHANGELOG.md` → ajustar parâmetros em `benchmark/rubric.json` → gerar a próxima versão.

## Estado

Primeira etapa fechada: **header** (1.1), com a base de cor e a tipografia consolidadas junto (0.2, 0.3, 0.4). Regras em `skill/references/header.md` e `skill/references/cores.md`; exemplo golden em `benchmark/components/header/outputs/v4/header-08-estados-tema/`.

Etapa atual: **sidebar (1.2), v1 em crítica**. Três variantes do **Em Dia**, aplicativo demonstrativo de gestão financeira pessoal: minimalista, modular (trilho + painel contextual) e com perfil recolhível. Cadastro de boletos/contas, baixa, filtros, ajustes de tema e nome/foto editáveis, com persistência local. Briefing em `benchmark/inputs/sidebar-em-dia.md`; histórico em `docs/levantamentos/sidebar.md`; outputs em `benchmark/components/sidebar/outputs/v1/`; galeria em `benchmark/screenshots/sidebar/index.html`. Teste funcional: `npm run test:sidebar`. Ainda não é uma etapa aprovada.

Referências de `dashboard` e da metodologia de identificação de AI slop (`skill/references/auditoria-ai-slop.md`) adicionadas em 2026-11-12, a partir do reel de `@prof.julianofaccioni`. Os 25 sinais viraram parâmetros executáveis em `benchmark/rubric.json` (camada 1). Primeira medição do `hero` v1: 1 sinal estático (emoji `✔` usado como ícone no `hero-02`). Screenshots das 4 páginas gerados em 1440/768/390, sem scroll horizontal; galeria em `benchmark/screenshots/hero/index.html`.

`reference/taste-skill/` é somente leitura. Nenhum conteúdo dela é copiado para a skill.

Header: v1 com três direções (editorial, minimal, produto), v2 centrada, v3 com slots de utilidade (busca, carrinho, notificações, configurações e perfil) e v4 com estados de hover, troca de tema claro/escuro e o sol/lua funcional — em `benchmark/components/header/outputs/v4/`, nas duas opções de tipografia moderna (Geist e Instrument Sans). A v4 foi aprovada e fechada em 2026-11-18: **0 sinais** nas duas fontes, sem overflow em 390.
