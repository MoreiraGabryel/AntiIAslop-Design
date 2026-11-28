# Dashboard

## Objetivo
Tela de acompanhamento de produto ou operação. Deve responder a perguntas reais com dado verificável, e não exibir um mockup bonito de "painel".

## Princípios
- Cada bloco existe para responder a uma pergunta. Se não há pergunta, o bloco não entra.
- KPI sempre com valor, período, comparação e fonte: `R$ 128.430 · outubro · +8% vs. setembro`.
- Cor codifica significado (série, status, alerta), nunca decora. No máximo 2–3 séries por gráfico.
- Densidade de produto: mais dado e menos moldura. Um card não precisa de card dentro.
- Sidebar só com destinos que existem e funcionam. Filtro só se altera o dado.
- Texto de insight é uma frase acionável, não um parágrafo gerado.

## Anti-padrões (slop)
- Gradiente roxo/azul, neon sobre preto ou glassmorphism nos cards.
- Sombra desproporcional e faixa colorida na borda do card.
- Eyebrow em todo título, emoji nos títulos ou como ícone e ícone de brilho (✨) decorativo.
- Ícone colorido em cada KPI e badge verde com setinha sem base de comparação.
- Tag "AO VIVO" sem atualização em tempo real.
- Chips coloridos usados como decoração.
- Rosca com o total no meio para dado que não é parte de um todo.
- Arco-íris nos gráficos e sparkline sem eixo ou período.
- Título de gráfico como rótulo de planilha ("Vendas por mês").
- "Bem-vindo de volta" como única saudação.
- Menu lateral de enfeite, filtro que não filtra e insight em texto que ninguém lê.

## Padrões aceitos
- Números grandes e legíveis, com rótulo curto e delta com período.
- Tabela ou lista densa quando o dado é tabular; gráfico só quando a forma do dado importa.
- Estado vazio, de carregamento e de erro desenhados.
- Filtros no topo que atualizam todos os blocos e mostram o recorte ativo.
- Tema dark e light com os mesmos tokens de `tokens.css`.

## Checklist
- [ ] Todo KPI tem período, comparação e fonte.
- [ ] Nenhum gráfico usa cor sem significado.
- [ ] Nenhum controle é decorativo: filtros, abas e sidebar funcionam.
- [ ] Título de cada bloco diz o que o dado responde.
- [ ] Legível e operável em 390 px, sem scroll horizontal da página.
- [ ] Funciona em dark e light.

## Regras aprendidas

Ver `CHANGELOG.md` e `references/auditoria-ai-slop.md`.
