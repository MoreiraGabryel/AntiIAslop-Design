# Sidebar

## Objetivo
Navegação lateral de aplicação de produto (app shell). Deve ser densa o suficiente para uso diário e clara na hierarquia.

## Princípios
- Largura fixa e contida (cerca de 220–260 px expandida, 56–64 px recolhida).
- Agrupamento por seção com rótulo pequeno em caixa-alta moderada ou peso reduzido.
- Item ativo com indicação clara (fundo sutil + barra ou peso), não apenas cor.
- Ícones SVG consistentes em tamanho e traço.
- Suporte a recolher e a navegação por teclado.

## Anti-padrões (slop)
- Ícones emoji nos itens.
- Item ativo com gradiente colorido.
- Avatar grande com sombra no rodapé da sidebar.
- Todos os itens com o mesmo peso visual.

## Padrões aceitos
- Lista de itens com altura uniforme (cerca de 32–36 px).
- Contador ou badge discreto para notificações.

## Checklist
- [ ] Item ativo distinguível sem depender só de cor.
- [ ] Recolhível, com estado preservado entre páginas quando possível.
- [ ] Em mobile, vira drawer com overlay.
- [ ] Nas três variantes, expande ao passar o mouse e recolhe ao sair sem selecionar.
- [ ] Foco por teclado também revela a navegação; mobile não depende de hover.

## Regras aprendidas
- **2026-11-28 — interação comum às três estruturas:** desktop começa recolhido e expande ao entrar com o mouse; sair sem escolher nada recolhe novamente. O item da página atual, por si só, não mantém o painel aberto.
- No protótipo, selecionar uma opção da sidebar fixa a expansão durante a sessão; o controle de recolher libera essa fixação. Essa interpretação de pós-seleção está em teste, não é fechamento da etapa.
- A abertura transitória não é salva em `localStorage`. Teclado revela os rótulos ao receber foco; mobile mantém drawer por toque e Escape.
- Histórico em `CHANGELOG.md`; exemplos candidatos em `benchmark/components/sidebar/outputs/v1/`.
