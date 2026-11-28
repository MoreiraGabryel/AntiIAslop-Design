# Benchmark

O benchmark mede o quanto uma página gerada pela skill se aproxima do gosto visual definido no projeto — e o quanto ela ainda tem de AI slop. Cada versão (`v1`, `v2`, ...) passa pelas mesmas camadas, com os mesmos inputs, para que a comparação seja válida.

## Estrutura

| Caminho | Conteúdo |
|---------|----------|
| `rubric.json` | Parâmetros: 25 sinais, severidade, categoria, modo de detecção e correção |
| `audit.mjs` | Camada 1 — detectores estáticos (HTML/CSS) |
| `run.mjs` | Orquestra status, auditoria e screenshots |
| `inputs/` | Briefings de usuário, um por caso |
| `components/<etapa>/cases.json` | Casos da etapa e caminho de cada output |
| `components/<etapa>/outputs/<versão>/` | Páginas geradas |
| `screenshots/<etapa>/<caso>/` | Telas em 1440, 768 e 390 px, mais estados (ex.: menu aberto) |
| `screenshots/<etapa>/index.html` | Galeria de revisão gerada junto com os screenshots |
| `scores/<etapa>/<versão>/` | Resultado da auditoria por caso + `summary.json` |

## Estados

Além dos três viewports, `cases.json` pode declarar `states` — interações que mudam o layout e precisam ser vistas:

```json
"states": [
  { "id": "menu-aberto", "width": 390, "click": ".js-menu", "label": "menu aberto" },
  { "id": "tema-escuro-menu", "width": 390, "click": [".js-theme", ".js-menu"], "label": "tema escuro · menu aberto" },
  { "id": "hover-link", "width": 1440, "hover": ".nav-left a:nth-child(2)", "label": "hover no link" }
]
```

`states` vale para todos os casos da etapa; cada caso também pode ter o seu próprio `states`, somado à lista global. `click` aceita um seletor ou uma lista de seletores, executados na ordem. `hover` passa o mouse no seletor antes da captura. Quando o mesmo seletor existe mais de uma vez no DOM (desktop, mobile e menu), o runner usa o primeiro **visível**. `wait` ajusta a espera antes do clique (padrão: 300 ms).

Cada estado abre a página na largura indicada, executa os passos e captura **somente o viewport** (`390-menu-aberto.png`). A galeria inclui apenas os estados que rodaram sem erro, na ordem declarada.

## Parâmetros

Cada sinal em `rubric.json` tem:

- `severity` (1–3): quanto o sinal pesa no veredito e na prioridade de correção.
- `category`: `cor`, `tipografia`, `vaidade`, `dados`, `layout`. O `weight` da categoria ajusta a leitura do slop ao seu gosto.
- `mode`: `static` (detectável por HTML/CSS), `manual` (exige olho humano) ou `browser` (exige viewport real).
- `fix`: a correção esperada. É a ponte entre o sinal e a regra em `skill/references/<etapa>.md`.

Ajustar `severity` e `weight` é como o benchmark aprende o seu gosto: um sinal que você tolera desce de peso; um que te incomoda sobe.

## Camadas de teste

### Camada 0 — Briefing
O input é fixo por caso (`inputs/<caso>.md`). Nenhuma versão muda o briefing; só muda a skill.

### Camada 1 — Auditoria estática
```bash
node benchmark/run.mjs <etapa> --audit
```
Lê o HTML e o CSS (inclusive `<style>` e CSS linkado), aplica os detectores e grava `scores/<etapa>/<versão>/`. Saída por caso: sinais encontrados, peso, veredito e o que ficou para verificação manual.

Limite conhecido: regex não entende intenção. Um gradiente azul de marca legítima pode ser sinalizado; um card decorativo sem classe reconhecível pode passar. Por isso a camada 1 gera **suspeitas**, não sentença.

### Camada 2 — Render
```bash
node benchmark/run.mjs <etapa> --shoot
```
Captura 1440, 768 e 390 px, verifica scroll horizontal em 390 e renderiza os `states` declarados (ex.: menu aberto em 390, só o viewport). É a única camada que vê o resultado real: espaçamento, hierarquia, densidade e contraste.

### Camada 3 — Crítica de gosto
Leitura humana dos screenshots. Cada crítica vira uma decisão explícita:

- **Slop confirmado** → sinal da rubrica + correção objetiva.
- **Gosto** (não é slop, mas não é seu visual) → regra positiva em `references/<etapa>.md`.
- **Falso positivo da rubrica** → ajustar detector, `severity` ou `weight`.

### Camada 4 — Consolidação
A crítica vira regra em `skill/references/<etapa>.md`, entrada no `CHANGELOG.md` e, quando necessário, ajuste de parâmetro em `rubric.json`. A próxima versão (`v2`) é gerada com a skill atualizada.

### Camada 5 — Regressão
Rodar `--audit` e `--shoot` de novo e comparar `scores/<etapa>/<versão>/summary.json` com a versão anterior. Nenhuma regra nova pode reintroduzir um sinal já corrigido.

## Critério de convergência

Uma etapa está pronta quando, na versão mais recente:

1. A soma de sinais estáticos fica em **0–2**, sem sinal de severidade 3.
2. As verificações manuais críticas (eixo/fonte, densidade, card dentro de card) passam na leitura dos screenshots.
3. A crítica de gosto da camada 3 não pede mudança estrutural.

A versão aprovada vira exemplo de referência em `skill/references/<etapa>.md` e serve de baseline para as próximas etapas.

## Comandos

```bash
node benchmark/audit.mjs <arquivo.html|pasta> [--json]   # audita sem runner
node benchmark/run.mjs hero                              # status dos casos
node benchmark/run.mjs hero --audit                      # camada 1 + scores
node benchmark/run.mjs hero --shoot                      # camada 2 (+ galeria)
node benchmark/run.mjs hero --audit --shoot              # ciclo completo
```
