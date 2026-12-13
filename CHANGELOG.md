# CHANGELOG

## 2026-12-10 — licença e atribuição

- **Pedido do usuário:** adicionar licença de criação ao repositório e à skill, mantendo MoreiraGabryel como autor e mantenedor oficial, sem coautoria ou atribuição a IA.
- **Licença:** GNU Affero General Public License v3.0 (AGPL-3.0-only) em `LICENSE`; metadados em `package.json`.
- **Contribuições:** `CONTRIBUTING.md` define que pull requests e patches entram sob AGPL-3.0 e proíbem coautoria de IA.
- **Skill:** `skill/references/licenca-atribuicao.md` define o comentário de autoria no final de cada arquivo gerado e o `ANTIAISLOP-LICENSE.md` na raiz do projeto; texto integral em `skill/references/agpl-3.0.txt`; regra citada em `skill/SKILL.md` e `README.md`.
- **Estado:** aguardando revisão do usuário antes de commit/push.

---

## 2026-12-09 — footer — primeira versão pública Em Dia

- **Pedido do usuário:** usar site público, registrar as referências da nova versão e fazer commit/push com autoria exclusiva de MoreiraGabryel, sem coautoria.
- **Implementação candidata:** quatro áreas (marca, produto, informações, contato), ícones transparentes/monocromáticos, faixa informativa extensível sem certificações/pagamentos inventados, tema claro/escuro, diálogos e contato local sem envio. Estados de hover/foco/pressionado e mobile por toque.
- **Referências:** About/Useful Links/Contact, WorkScale, AURA e Bite Me!, com interpretação e limites em `skill/references/footer-publico-v1.md`. Originais das imagens não estão incluídos no repositório.
- **Evidências:** 0 sinais estáticos em `benchmark/scores/footer/v1/summary.json`; testes funcionais aprovados em `functional.json`; capturas locais em 1440/768/390 e estados adicionais. PNGs ignorados pelo Git conforme configuração existente.
- **Arquivo:** benchmark/components/footer/outputs/v1/footer-01-publico/; benchmark/components/footer/cases.json; benchmark/inputs/footer-em-dia-publico.md; benchmark/test-footer.mjs; skill/references/footer.md; skill/references/footer-publico-v1.md.
- **Estado:** aguardando revisão visual; nenhuma nova etapa fechada. Dashboard e header de produto registrados para depois; golden de header/sidebar intactos.

---

## 2026-12-09 — levantamento — footer, dados e interações

- **Pedido do usuário:** rodapés com ícones discretos/transparentes, adaptação mobile, contato e área extensível para pagamentos/ícones/selos; dashboards com gráficos, melhorias/gastos e scorecards reativos a eventos; nova vertente de header de produto; efeitos básicos em todas as interações.
- **Direção registrada:** feedback de hover/foco/pressionado e resultados de ações, sem depender de mouse; marcas e selos somente quando pertinentes e verdadeiros. Referências identificadas pelo conteúdo (About/WorkScale/Bite Me!/AURA/RevoNest), pois texto e anexos têm divergência de numeração.
- **Arquivo:** docs/levantamentos/footer.md; docs/levantamentos/dashboard.md; ROADMAP.md.
- **Escopo:** nenhuma nova aprovação/golden. Footer permanece etapa ativa; dados e header de produto ficam registrados para etapa posterior. Não modificar header/sidebar congelados. Implementar um bloco por vez com revisão visual do usuário.

---

## 2026-11-28 — sidebar — fechamento da etapa 1.2

- **Crítica do usuário:** “gostei de todos esse modelos”, solicitando fechar a etapa, desligar os servidores e seguir para a próxima.
- **Regra consolidada:** três estruturas aprovadas conforme o produto (minimalista, modular e com perfil), com expansão por mouse/foco, recolhimento ao sair sem seleção e fixação na sessão após escolher uma opção; controle para recolher e drawer por toque no mobile.
- **Golden:** os três diretórios `sidebar-01-minimal`, `sidebar-02-modular` e `sidebar-03-perfil` em `benchmark/components/sidebar/outputs/v1/`, junto a `shared/`.
- **Evidências:** 0 sinais estáticos em `benchmark/scores/sidebar/v1/summary.json`; testes funcionais das três variantes em `functional.json`; capturas em `benchmark/screenshots/sidebar/`, em 1440/768/390 e estados adicionais. Limitação da auditoria de HTML/CSS sobre conteúdo gerado por JS registrada na referência.
- **Arquivo:** skill/references/sidebar.md; docs/levantamentos/sidebar.md; ROADMAP.md; README.md; skill/SKILL.md; benchmark/components/sidebar/cases.json.
- **Operação:** servidor compartilhado da porta 4173 encerrado, sem apagar arquivos ou dados do navegador. Próxima etapa: 1.3 — Footer, em levantamento.

---

## 2026-11-28 — sidebar — expansão por mouse nas três variantes

- **Crítica do usuário:** faltou nas três sidebars abrir ao passar o mouse e fechar ao sair quando nada for selecionado; a interação deve estar embutida em todas.
- **Regra adicionada:** expansão transitória por mouse nas três estruturas, com recolhimento ao sair sem seleção; abertura equivalente por foco de teclado e drawer por toque no mobile.
- **Implementação em teste:** seleção fixa a abertura durante a sessão; controle de recolher libera a fixação. Não persiste o hover nem altera os dados financeiros.
- **Arquivo:** skill/references/sidebar.md; benchmark/components/sidebar/outputs/v1/shared/app.js e app.css.
- **Screenshot de referência:** benchmark/screenshots/sidebar/sidebar-01-minimal/1440-hover-aberta.png (e estados equivalentes nas outras variantes).
- **Validação:** benchmark/test-sidebar.mjs cobre hover, saída sem seleção, fixação após seleção, recolhimento manual e foco de teclado nas três variantes. Etapa ainda em crítica.

---

Cada crítica visual do usuário vira uma regra na `references/<etapa>.md` correspondente.

Formato de entrada:

```
## AAAA-MM-DD — <etapa> — <id do caso>

- **Crítica do usuário:** <texto ou resumo fiel>
- **Regra adicionada:** <regra objetiva, em uma linha>
- **Arquivo:** skill/references/<etapa>.md (seção "Regras aprendidas")
- **Screenshot de referência:** benchmark/screenshots/<etapa>/<caso>/<largura>.png
```

---

## 2026-11-08 — setup — esqueleto

- **Crítica do usuário:** nenhuma ainda. Esqueleto criado a partir do briefing de design (eliminar hero centralizado + 3 cards + CTA, gradiente roxo, emoji como ícone, sombras exageradas e cards iguais empilhados).
- **Regra adicionada:** nenhuma (estrutura inicial).
- **Arquivo:** skill/SKILL.md

---

## 2026-11-12 — dashboard — fonte externa (reel)

- **Crítica do usuário:** nenhuma ainda. Metodologia de identificação de AI slop levantada a partir do reel de `@prof.julianofaccioni` ("Reconheceu algum?", https://www.instagram.com/reel/DfprYblibPD/): 20 sinais citados no vídeo, desdobrados em 25 verificações.
- **Regra adicionada:** checklist de auditoria em 5 categorias (cor e acabamento, tipografia e hierarquia, componentes de vaidade, dados e gráficos, layout e interação), com escala de veredito e correção para cada sinal; etapa `dashboard` com os mesmos sinais convertidos em anti-padrões.
- **Arquivo:** skill/references/auditoria-ai-slop.md, skill/references/dashboard.md
- **Screenshot de referência:** — (fonte em vídeo, transcrição anexada em auditoria-ai-slop.md)

---

## 2026-11-12 — benchmark — parâmetros executáveis

- **Crítica do usuário:** os sinais da auditoria devem servir de parâmetro do benchmark, para que camadas de teste aproximem a skill do gosto visual.
- **Regra adicionada:** 25 sinais convertidos em `benchmark/rubric.json` (severidade 1–3, peso por categoria, modo `static`/`manual`/`browser` e correção). Camada 1 em `benchmark/audit.mjs`; runner com `--audit` e `--shoot`; scores por etapa/versão; convergência em 0–2 sinais estáticos, sem severidade 3, com aprovação na crítica de gosto.
- **Arquivo:** benchmark/rubric.json, benchmark/audit.mjs, benchmark/README.md, benchmark/run.mjs
- **Screenshot de referência:** —

---

## 2026-11-18 — header — fechamento da etapa 1.1

- **Crítica do usuário:** aprovou a estrutura centrada da v3 ("gostei desse novo header") e pediu hover simples de aparência premium, com sublinhado nos links e alternador sol/lua funcional. Depois pediu cor explícita e harmoniosa e aprovou as oito recomendações de fechamento.
- **Regra adicionada:** header centrado com 3 + logo + 3, CTA após Blog, busca/tema à esquerda e carrinho/sino/engrenagem/avatar à direita; 36 px entre links, 72 px de altura, colapso em 1180 px; ativo por sublinhado com um destaque por vez; hover de ícone a 7%, CTA −14%, avatar com anel de 2 px; tema sol/lua que mostra o destino, segue o sistema, grava em `localStorage` e atualiza `aria-pressed` e `color-scheme`.
- **Arquivo:** skill/references/header.md, skill/references/cores.md, skill/tokens.css
- **Screenshot de referência:** benchmark/screenshots/header/header-08-estados-tema/ (1440, 768, 390, menu, tema escuro, hovers)

---

## 2026-11-18 — cores — base explícita

- **Crítica do usuário:** "preciso que esteja explícito cores que faça harmonia… preciso criar uma base inicial boa".
- **Regra adicionada:** uma rampa neutra quente de 12 passos, uma rampa teal e três semânticas; accent único (teal `#0f766e` no claro, `#e9e6df` no escuro); tons de interação explícitos (`#eae9e6`, `#e2e0dc`, `#f8f7f6`); contraste medido e proibição de `faint` como texto.
- **Arquivo:** skill/references/cores.md, skill/tokens.css
- **Screenshot de referência:** benchmark/screenshots/header/header-08-estados-tema/390-tema-escuro.png
