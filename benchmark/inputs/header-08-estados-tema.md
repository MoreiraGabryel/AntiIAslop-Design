# Input de benchmark — header — 08

**Direção:** centrado com slots de utilidade + estados de interação e tema claro/escuro.
**Contexto:** sistema/loja com área logada; header de marketing e de produto.
**Pedido:** manter a estrutura aprovada da v3 (3 páginas + logo central + 3 páginas, busca à esquerda, carrinho/sino/engrenagem/avatar à direita) e acrescentar:

- **Hover simples e premium** nos links de navegação: sublinhado que cresce da esquerda, mudança de tom de `muted` para `text`. Nada de fundo, pill ou sombra.
- **Hover nos ícones**: fundo em tom sutil (7% do texto), cor do ícone sobe para `text`.
- **Hover no CTA**: escurece levemente o accent (90% accent + preto), sem mover o botão.
- **Avatar**: anel de 2 px em `border`, com offset, sem sombra.
- **Linhas do painel**: fundo a 3% do texto ao passar o mouse.
- **Tema claro/escuro funcional**: botão sol/lua tradicional, com troca de ícone por rotação/opacidade, `aria-pressed` e rótulo que muda. Segue o sistema por padrão, grava a escolha em `localStorage` e reage à mudança do sistema quando não há escolha manual.
- **Transição de tema** de 220 ms em fundo, texto e borda; respeitar `prefers-reduced-motion`.

**Tema escuro:** proposto em tons quentes, quase monocromático — fundo `#0f0e0c`, superfície `#191816`, borda `#2a2825`, texto `#f4f2ee`, accent claro `#e9e6df` (CTA branco com texto escuro). Sem brilho, sem neon, sem vidro.

**Mobile:** o botão de tema fica no header fechado (menu / logo / tema / carrinho / avatar) e também no topo do menu aberto, para não ficar inacessível quando o menu cobre a tela.

**Restrições:** tokens de `skill/tokens.css`; sem gradiente, glass, sombra pesada, emoji ou ícone decorativo; ícones em SVG stroke; alvos de toque ≥ 30 px.
