# Auditoria de AI slop

## Objetivo
Identificar rápido se uma interface — site, landing page ou dashboard — foi produzida por alguém que não domina design (e usa IA como atalho), e converter cada sinal em correção objetiva.

Fonte da lista inicial: reel de `@prof.julianofaccioni` — "Reconheceu algum?" (12/11/2026). O checklist abaixo é a versão operacional daquela lista; a transcrição fiel está no fim do arquivo. Os itens sem `†` vêm literalmente do vídeo; os itens com `†` são desdobramentos operacionais para fechar a auditoria.

## Como usar
1. Abra a interface em 1440, 768 e 390 px; em dark e light quando existirem.
2. Percorra as categorias e marque cada sinal presente.
3. Conte os sinais. O veredito é sobre a soma, não sobre um item isolado.
4. Para cada sinal marcado, aplique a correção da coluna "Em vez disso".
5. Sinal que se repete em mais de uma tela vira regra em `references/<etapa>.md`.

## Escala

| Sinais marcados | Leitura |
|-----------------|---------|
| 0–2 | Interface intencional; revisar detalhe |
| 3–5 | Slop leve: parece template |
| 6–9 | Slop evidente: produto não transmite confiança |
| 10+ | Slop estrutural: refazer hierarquia e sistema visual |

## 1. Cor e acabamento

| # | Sinal | Por que denuncia | Em vez disso |
|---|-------|------------------|--------------|
| 1 | Gradiente roxo/azul no fundo ou no texto | É o atalho visual de "startup de IA"; não vem da marca nem do dado | Cor sólida com um único acento |
| 2 | Neon sobre preto | Contraste artificial para parecer tecnológico | Dark real: superfícies em camadas e contraste por tipografia |
| 3 | Efeito de vidro (glassmorphism) nos cards | Blur decorativo reduz legibilidade e não tem função | Fundo opaco, borda sutil, hierarquia por espaçamento |
| 4 | Sombra desproporcional | Profundidade sem relação com a elevação real do elemento | No máximo uma sombra sutil; preferir borda e contraste |
| 5 | Faixa colorida na borda do card | Enfeite para diferenciar cards que deveriam ser diferentes pelo conteúdo | Diferenciar por conteúdo, não por fita colorida |

## 2. Tipografia e hierarquia

| # | Sinal | Por que denuncia | Em vez disso |
|---|-------|------------------|--------------|
| 6 | Eyebrow (kicker) em todo título | Quando tudo tem sobretítulo, nada tem hierarquia | Eyebrow só onde houver contexto real a acrescentar |
| 7 | Emoji nos títulos ou como ícone | Substitui ícone e linguagem visual por enfeite | Título em texto; ícone em SVG quando necessário |
| 8 | Ícone de brilho (✨) como decoração | Marca de "gerado por IA" para dar aparência premium | Remover; usar acento de cor ou peso tipográfico |
| 9 | Título de gráfico como rótulo de planilha ("Vendas por mês") | Descreve a coluna, não a pergunta que o painel responde | Título-pergunta ou título com a leitura do dado |
| 10 | "Bem-vindo de volta" | Saudação genérica que não usa nada do contexto do usuário | Nome, último acesso ou a tarefa pendente |

## 3. Componentes de vaidade

| # | Sinal | Por que denuncia | Em vez disso |
|---|-------|------------------|--------------|
| 11 | Tag "AO VIVO" | Sensação de tempo real sem dado em tempo real por trás | Mostrar horário da última atualização |
| 12 | Chips coloridos | Cor usada para decorar, não para categorizar | Chip só para status com semântica fixa |
| 13 | Ícone colorido em cada KPI | Cada card ganha cor e ícone diferentes sem significado | Ícone neutro e consistente, ou nenhum |
| 14 | Badge verde com setinha de tendência | Variação sem base de comparação, período ou meta | Mostrar delta com período e referência (`+8% vs. mês anterior`) |
| 15 | Rosca com o total no meio | Donut para dado que não é parte-de-um-todo | Barra ou número direto quando o total é o dado principal |
| 16 | Sparkline minúscula | Forma sem eixo, escala ou período: não comunica tendência | Linha com eixo, intervalo e ponto final rotulado |

## 4. Dados e gráficos

| # | Sinal | Por que denuncia | Em vez disso |
|---|-------|------------------|--------------|
| 17 | Arco-íris nos gráficos | Cor sem codificar nada; séries indistinguíveis e não acessíveis | Uma cor por significado, no máximo 2–3 séries |
| 18 † | Gráfico sem unidade, eixo ou fonte | Não permite leitura nem verificação | Unidade, período e origem do dado sempre visíveis |
| 19 † | Números plausíveis demais / redondos | Dado de enchimento, não dado real | Dado realista com variação e casos de borda |
| 20 | Insight em texto que ninguém lê | Parágrafo gerado que não aponta ação | Uma frase curta com a decisão que o dado sugere |

## 5. Layout e interação

| # | Sinal | Por que denuncia | Em vez disso |
|---|-------|------------------|--------------|
| 21 | Menu lateral de enfeite | Sidebar sem navegação real, só para preencher o layout | Sidebar só com destinos que existem |
| 22 | Filtro que não filtra | Controle decorativo que não altera o dado | Todo controle altera o estado ou não existe |
| 23 † | Card dentro de card com o mesmo peso | Falta de hierarquia espacial | Um nível de container; agrupar por seção |
| 24 † | Muito espaço vazio com pouco dado | Densidade de landing page em tela de produto | Densidade adequada ao uso: mais dado, menos moldura |
| 25 † | Scroll horizontal em 390 px | Layout não foi testado no mobile | Reflow real; tabela rola só dentro do próprio container |

## Veredito rápido

- **Parece template?** Conte sinais das categorias 1 e 3.
- **Parece dashboard de demonstração?** Conte sinais das categorias 3 e 4.
- **Parece que ninguém usou?** Conte sinais das categorias 2 e 5.
- **Confia no número?** Se faltar período, comparação ou fonte em qualquer KPI, o painel falha independentemente do visual.

## Transcrição fiel da fonte

> Gradiente roxo e azul, neon em cima de preto, efeito de vidro nos cards, sombra desproporcional, eyebrow em todo título, tag de "ao vivo", chips coloridinhos, ícone colorido nos KPIs, ícone verde com setinha, emoji nos títulos, ícone de brilho, rosca com total no meio, arco-íris nos gráficos, título "Vendas por mês", sparkline pequeninha, "bem-vindo de volta", faixa colorida na borda, menu lateral de enfeite, filtro que não filtra, insight em texto que ninguém lê.

## Regras aprendidas

Ver `CHANGELOG.md`.
