# Levantamento — Header

Status: **fechado em 2026-11-18.** Regras finais em `skill/references/header.md` e `skill/references/cores.md`.
Objetivo: extrair regras de header que reflitam o gosto do usuário, não um header genérico.

## Como responder

- Pode responder em blocos, na ordem que fizer sentido.
- Pode mandar prints, links ou nomes de sites como referência.
- "Não sei" é resposta válida: nesse caso eu gero variantes para você escolher.

## Bloco 1 — Contexto e conteúdo

1. O header é de site de marketing (landing/institucional), de produto (app logado) ou os dois com variantes? Qual é a prioridade agora?
2. O que pode existir no header: logo, links de navegação, busca, CTA, entrar/avatar, seletor de tema, seletor de idioma, status?
3. Qual o número máximo de links de navegação? Quais rótulos são obrigatórios?
4. No mobile, o que permanece no header e o que vai para o menu?

## Bloco 2 — Comportamento

5. Estático, sticky sempre visível, ou sticky que esconde ao descer e reaparece ao subir?
6. O header fica transparente sobre o hero ou tem superfície própria desde o topo?
7. Ao rolar, muda algo? (borda, sombra, blur, fundo) Em qual ponto?
8. Menu mobile: drawer lateral, tela cheia, dropdown, bottom sheet?

## Bloco 3 — Visual

9. Alinhamento: logo à esquerda + links à esquerda, logo à esquerda + links ao centro + ações à direita, ou outro?
10. Altura e densidade: compacto (48–56 px), padrão (56–64 px) ou espaçoso (64–80 px)?
11. Links: caixa alta ou capitalização normal? Peso, tamanho e espaçamento? Estado ativo por cor, underline ou pill?
12. CTA: sólido, outline ou link? Quantas ações? "Entrar" é link separado do CTA principal?
13. Logo: wordmark tipográfico ou símbolo + nome? Altura em relação ao header?
14. Ícones: stroke ou filled? Tamanho? Com rótulo ou só ícone?

## Bloco 4 — Gosto e anti-gosto

15. Cite 2–3 headers que você admira (link/print) e o porquê em uma frase.
16. Cite 2–3 coisas que te irritam em header (ex.: blur, sticky, CTA duplicada, hambúrguer no desktop).
17. Existe algum comportamento obrigatório? (skip link, foco visível, atalho de busca, área de toque mínima)

## Variantes v1 — para crítica

Renderizadas em 1440 / 768 / 390 px, com o estado de menu aberto em 390. Auditoria estática: **0 sinais** nas três (ver `benchmark/scores/header/v1/summary.json`).

| # | Direção | O que está sendo testado | 1440 | 390 |
|---|---------|--------------------------|------|-----|
| A | editorial denso | nav à esquerda + ativo por underline + CTA sólido; menu em drawer à direita | 60 px, sticky com borda | 56 px; marca + "Começar" + hambúrguer |
| B | minimal arejado | nav centralizada + ativo em pill + CTA outline; header estático, sem borda; menu em tela cheia | 72 px, sem superfície própria | 64 px; só marca + "Menu" |
| C | produto / app | workspace + nav de produto + busca ⌘K + conta; menu em drawer à esquerda | 56 px, sólido, sticky | 52 px; marca, workspace, busca, sino, avatar, menu |

Arquivos: `benchmark/components/header/outputs/v1/<caso>/index.html` · telas: `benchmark/screenshots/header/<caso>/` · comparativos enviados no Telegram.

### O que preciso saber de cada variante

Responder só o que fizer sentido; "essa não" também é resposta útil.

1. **Altura**: 60 (A), 72 (B) ou 56 (C) — qual densidade parece certa para marketing? E para produto?
2. **Marca**: wordmark tipográfico (A) ou símbolo + nome (B/C)?
3. **Links**: underline (A), pill (B) ou fundo sutil (C)? Caixa alta ou capitalização normal?
4. **CTA**: sólido (A), outline (B) ou nenhum no topo, só no drawer (C)?
5. **"Entrar"**: link separado do CTA (A/B) ou fora do header (C)?
6. **Mobile fechado**: o que deve sobrar no topo — CTA visível (A), só menu (B) ou busca/sino/avatar (C)?
7. **Menu mobile**: drawer à direita (A), tela cheia (B) ou drawer à esquerda (C)? Tamanho do link: 18, 24 ou 16 px?
8. **Sticky**: sempre visível (A/C) ou estático (B)? Superfície desde o topo (A/C) ou sem borda/fundo próprio (B)?
9. **Busca**: só em produto (C) ou também em marketing?
10. **O que está errado** em qualquer uma: alinhamento, espaço, peso, contraste, algo que "não parece você".

## Decisões da v2 (histórico)

Confirmadas por você em 2026-11-18, ainda sem virar regra final:

1. **Estrutura**: 6 caminhos no total, logo no centro, 3 páginas à esquerda e 3 à direita, centralizados. Referência: `header-04-centrado`.
2. **Forma dos botões**: cantos arredondados (teste em 10 px), em vez dos 4 px da v1.
3. **Tipografia**: fonte mais moderna que a `system-ui`. Duas opções em teste com o mesmo layout: **Geist** (neutra, de interface) e **Instrument Sans** (grotesca, com mais caráter). Arquivos locais em `skill/fonts/` (SIL OFL), carregados por `skill/fonts.css`.

Pontos assumidos na v2 e que ainda precisam de confirmação:

- O CTA "Começar" ocupa um slot depois dos 3 links da direita; "Entrar" aparece só no menu mobile.
- Link ativo por underline; o logo é só wordmark ("Norte").
- Em ≤ 980 px o header vira: menu à esquerda, logo ao centro, CTA à direita.
- Sticky com borda inferior; botões a 10 px; cards continuam no raio médio dos tokens.

## Variantes v2 — para crítica

| # | Direção | O que está sendo testado | Mobile |
|---|---------|--------------------------|--------|
| D | centrado · Geist | 3 + logo + 3, CTA arredondado, tipografia neutra | 64 px; menu / logo / CTA; overlay com 6 links numerados |
| D2 | centrado · Instrument Sans | mesma estrutura, tipografia com mais personalidade | idêntico |

Arquivos: `benchmark/components/header/outputs/v2/` · telas: `benchmark/screenshots/header/` · comparativo de tipografia enviado no Telegram.

### Perguntas da v2

1. **Fonte**: Geist ou Instrument Sans? Ou nenhuma das duas (posso testar Manrope, Plus Jakarta, Space Grotesk)?
2. **Raio dos botões**: 10 px está bom, ou prefere mais arredondado (12–14 px) / pill?
3. **O raio vale para quê**: só botões, ou também cards, inputs e o menu?
4. **Ativo**: underline (como está) ou pill com fundo?
5. **Logo**: só o wordmark ou símbolo + nome?
6. **CTA**: "Começar" depois dos 3 links da direita está bom? "Entrar" pode ficar só no menu mobile?
7. **Tablet (768)**: manter o menu colapsado ou tentar os 6 links no centro?

## Variante v3 — slots de utilidade (em avaliação)

Evolução direta da v2, a partir do seu pedido de mais afastamento entre os links e de espaço reservado nas pontas para perfil, configurações e elementos de sistema/loja. Referências: `header-06-centrado-utilitarios` (Geist) e `header-07-centrado-utilitarios-instrument` (Instrument Sans).

O que mudou em relação à v2:

- **Respiro entre links**: 28 → **36 px**. O grupo continua centralizado em volta do logo, sem deslocá-lo.
- **Ponta esquerda**: slot de utilidade com **busca**.
- **Ponta direita**: **carrinho, notificações, engrenagem (configurações) e avatar** com iniciais.
- **Breakpoint**: o colapso para mobile subiu de 980 para **1180 px**, para os 6 links não encostarem nos ícones.
- **Mobile**: menu à esquerda, logo ao centro, **carrinho + avatar** à direita. O CTA "Começar" sai do topo e vai para o menu, junto com "Entrar", "Configurações", "Notificações" e "Ajuda".

Medidas verificadas em 1440 px:

| Elemento | Medida |
|----------|--------|
| Margens nas pontas | 120 px de cada lado |
| Busca | 32×32 |
| Links | 36 px entre si; 14 px / peso 500 |
| Logo | 52×20, centro em x=720 |
| CTA "Começar" | 94×36, raio 10 px |
| Ícones de utilidade | 32×32, raio 8 px |
| Avatar | 30×30 |

Menu mobile: 6 links terminam em y=540, linha de meta 540–594, CTA de 358×48 no pé (até y=884). Sem scroll horizontal nem vertical em 390×900.

Arquivos: `benchmark/components/header/outputs/v3/` · telas: `benchmark/screenshots/header/` · imagens e ZIP enviados no Telegram.

### Perguntas da v3

1. **Elementos dos slots**: busca à esquerda e carrinho/sino/engrenagem/avatar à direita está certo? Falta algo (idioma, tema, loja física) ou sobra?
2. **Afastamento**: 36 px entre links é o ponto, ou ainda quer mais respiro?
3. **Mobile fechado**: carrinho + avatar no topo e CTA só no menu funciona, ou o CTA precisa continuar visível?
4. **Breakpoint**: colapsar em 1180 px está bom? (Em 1200 px o desktop ainda cabe.)
5. **Ícones**: stroke de 1,6 px e 32 px de área está no tom? Quer tooltip/rótulo em algum?
6. **Avatar**: iniciais (MG) ou foto? Formato quadrado arredondado ou círculo?
7. **Ordem**: a engrenagem fica antes do avatar? O carrinho é o primeiro da ponta direita?

Continuam abertas da v2: **fonte** (Geist × Instrument), **raio** (10 px × 12–14 px × pill), **ativo** (underline × pill), **logo** (wordmark × símbolo + nome), **Entrar** só no menu mobile e **tablet** (menu colapsado × 6 links visíveis).

## Variante v4 — estados de interação e tema (aprovada)

Evolução da v3, que você aprovou. A estrutura não mudou: busca + tema à esquerda, 3 + logo + 3 no centro, carrinho/sino/engrenagem/avatar à direita, 36 px entre links, colapso em 1180 px. O que entrou foi o comportamento.

Referências: `header-08-estados-tema` (Geist) e `header-09-estados-tema-instrument` (Instrument Sans).

### Estados

| Elemento | Normal | Hover | Tempo |
|----------|--------|-------|-------|
| Link de navegação | `muted`; ativo com sublinhado de 1,5 px | cor sobe para `text`; sublinhado cresce da esquerda (`scaleX 0→1`); o sublinhado do ativo sai de cena enquanto outro link está em hover | 150 ms cor · 220 ms sublinhado |
| Ícone (busca, tema, carrinho, sino, engrenagem) | `muted`, sem fundo | fundo a 7% do texto, cor sobe para `text` | 150 ms |
| CTA | `accent` | escurece 14% (`86% accent + preto`), sem deslocar | 150 ms |
| Avatar | sem anel | anel de 2 px em `border`, 2 px de respiro | 150 ms |
| Linha do painel | superfície | fundo a 3% do texto | 220 ms |
| Link mobile | `text` / ativo em `accent` | cor sobe para `text`; o índice acompanha | 150 ms |

Todos os hovers ficam dentro de `@media (hover: hover)`, então não grudam no toque. `prefers-reduced-motion` zera as transições.

### Tema claro/escuro

- Botão sol/lua tradicional em SVG stroke, 16 px, dentro de 32 px de área.
- Mostra o **destino**: lua no claro (toque leva ao escuro), sol no escuro.
- Troca de ícone por opacidade + rotação de 45°, 280 ms.
- Funcional: segue `prefers-color-scheme` por padrão, grava a escolha em `localStorage`, reage a mudança do sistema quando não há escolha manual, atualiza `aria-pressed` e o rótulo ("Ativar tema escuro" / "Ativar tema claro") e ajusta `color-scheme` (scrollbar e controles nativos).
- No mobile, o botão fica no header fechado (menu / logo / tema / carrinho / avatar) **e** no topo do menu aberto, que cobre a tela.
- Troca de tema com transição de 220 ms em fundo, texto e borda.

Paleta escura aprovada — quente, quase monocromática, CTA branco:

| Token | Claro | Escuro | Contraste |
|-------|-------|--------|-----------|
| `bg` | `#fafaf9` | `#0f0e0c` | — |
| `surface` | `#ffffff` | `#1c1917` | — |
| `border` | `#e7e5e4` | `#2a2825` | — |
| `text` | `#1c1917` | `#f4f2ee` | 17,3:1 |
| `muted` | `#57534e` | `#a8a29e` | 7,7:1 |
| `accent` / `accent-text` | `#0f766e` / branco | `#e9e6df` / `#14120f` | 15,0:1 |

Sem brilho, neon, gradiente ou vidro. Migrada para `skill/tokens.css` e para a referência `skill/references/cores.md`.

### Estados capturados

`390.png`, `390-menu-aberto.png`, `390-tema-escuro.png`, `390-tema-escuro-menu.png`, `1440-hover-link.png`, `1440-hover-cta.png`, `1440-hover-avatar.png`, além dos três viewports. O runner agora aceita `click` em lista e `hover` (documentado em `benchmark/README.md`).

Auditoria: **0 sinais** nas duas fontes, sem overflow em 390. Interações verificadas por medição: sublinhado em `scaleX(1)` só no link em hover, fundo do ícone em 7%, CTA 14% mais escuro, opacidade dos ícones trocada, tema persistindo após reload.

### Perguntas da v4

1. **Hover do link**: sublinhado crescendo + ativo saindo de cena está no ponto, ou prefere o ativo sempre visível?
2. **Ícone**: fundo a 7% está sutil demais? (posso ir a 10%)
3. **CTA**: escurecer 14% é suficiente ou quer um efeito mais evidente?
4. **Avatar**: anel de 2 px ou prefere só o fundo?
5. **Lugar do tema**: à esquerda junto da busca (como está) ou à direita junto do perfil?
6. **Paleta escura**: quente e quase monocromática com CTA branco, ou manter o teal como accent no escuro?
7. **Modo automático**: seguir o sistema e memorizar a escolha está bom? Precisa de uma opção explícita "seguir sistema" no menu?

## Respostas

As respostas das v1–v4 estão consolidadas em **Decisões consolidadas** (abaixo) e viraram as regras de `skill/references/header.md` e `skill/references/cores.md`.

## Decisões consolidadas

4. **Estrutura da v3 aprovada** ("gostei desse novo header", 2026-11-18): busca à esquerda; 3 + logo + 3 páginas; carrinho, notificações, engrenagem e avatar à direita; 36 px entre links; 120 px de margem nas pontas em 1440; colapso em 1180 px.

5. **Tipografia**: **Geist** como `--font-sans` da skill. Instrument Sans fica como alternativa pontual, não padrão.

6. **Raio**: **10 px** em controles (botões, avatar, botão de menu) e **8 px** em ícones e superfícies. Sem pill. Cards e inputs usam o raio médio.

7. **Estado ativo**: sublinhado de 1,5 px com **um destaque por vez** — o sublinhado do ativo sai de cena enquanto outro link está em hover.

8. **Marca**: **wordmark "Norte"** no centro geométrico. Símbolo só quando houver marca real.

9. **CTA e "Entrar"**: "Começar" depois de Blog, único CTA sólido; "Entrar" só no menu mobile. CTA não fica visível no header mobile fechado.

10. **Tablet**: menu **colapsado** a partir de 1180 px. Seis links + utilidades não cabem com respiro.

11. **Tema**: alternador sol/lua **à esquerda**, junto da busca. Paleta escura **quente e quase monocromática**, com CTA branco. Segue o sistema por padrão, grava a escolha em `localStorage`, sem opção explícita "seguir sistema" no menu.

12. **Intensidade dos hovers**: ícone a **7%** do texto, CTA **−14%**, avatar com **anel de 2 px** e 2 px de respiro. Mantidos como estão.

13. **Base de cor explícita** (2026-11-18): rampa neutra quente de 12 passos, rampa teal, três semânticas e tons de interação explícitos em `skill/tokens.css`. Regras de uso e contraste medido em `skill/references/cores.md`.

14. **Correções no escuro**: `surface` passou de `#191816` para `#1c1917` e `muted` de `#a39d95` para `#a8a29e`, para fechar a rampa neutra; `focus` em `#d6d2c8`.

Aprovações registradas: painel de conciliação do hero como card único (intencional), respiro do hero não vazio, nenhuma mudança estrutural na v4.

<!-- Só entra aqui o que o usuário confirmou. No fechamento da etapa, isto é copiado para skill/references/header.md. -->
