# Levantamento — Dashboard e header de produto

Status: **referências recebidas em 2026-12-09; implementação futura**. Etapa atual continua 1.3 — Footer. Não há nova variante aprovada neste levantamento.

## Pedido do usuário

- Interfaces voltadas a dados devem mostrar gráficos e informações de melhorias, desempenho ou gastos conforme o produto.
- Gráficos e scorecards devem reagir a eventos preestabelecidos, não permanecer como imagens ou números decorativos.
- O header do exemplo enviado também pode virar uma nova vertente de design.
- Toda interação deve ter feedback básico e funcionar com mouse, teclado e toque.

## Referência visual — RevoNest

O último anexo mostra marca à esquerda, navegação horizontal central, busca/notificações/perfil à direita, saudação, imagem de imóvel, KPIs com pequenas séries, comparativo de orçamento, tabela e distribuição de portfólio.

É referência de estrutura e relação entre produto/dados, não aprovação de cada detalhe. Não copiar o emoji, séries sem contexto, unidades incoerentes, gradientes decorativos ou a paleta multicolorida contrariando a auditoria existente. Imagem do produto só quando contribuir com a tarefa, sem ocupar o lugar de informação necessária.

## Contrato a definir antes da geração

1. Pergunta respondida por cada KPI/gráfico e a origem dos dados (ou identificação explícita de demonstração).
2. Evento → mudança dos dados → recálculo dos indicadores → feedback visível e acessível.
3. Período ativo, unidade, comparação e limiares de alerta.
4. Estado de carregamento, vazio e erro. Um delta positivo de gasto não significa automaticamente melhora.

Exemplos possíveis no Em Dia, ainda propostas: adicionar despesa recalcula gasto em aberto; dar baixa altera total pago; trocar período filtra gráficos e indicadores; ultrapassar um orçamento definido exibe alerta com valor e explicação. Não inventar orçamento ou melhora sem base de comparação.

## Interações para verificar

- Filtro e abas alteram de fato o recorte; valores e séries continuam consistentes.
- Detalhes de pontos/séries acessíveis por hover **e** foco/toque; tooltip não é a única maneira de ler os dados (oferecer resumo/tabela).
- Scorecard muda valor/estado após evento real do protótipo, sem sucesso fictício.
- Cor tem significado e vem acompanhada de rótulo; respeitar movimento reduzido.

## Nova vertente — header de produto

Extensão solicitada da etapa 1.1, a desenvolver com o shell de produto no momento apropriado. Marca + abas de contexto + utilidades de busca/notificações/perfil, com estados e comportamento mobile próprios. O header centrado de marketing v4 permanece golden e não deve ser sobrescrito.

A saudação/título abaixo da navegação pertence ao page header (1.4); distinguir os dois componentes. Busca e notificações só aparecem quando houver comportamento correspondente.

## Origem

Imagem RevoNest anexada à conversa em 2026-12-09; original ainda não salvo no projeto. Ver também `skill/references/dashboard.md` e `skill/references/auditoria-ai-slop.md`.
