# Levantamento — Sidebar

Status: **fechado em 2026-11-28** — usuário aprovou todos os três modelos e pediu o fechamento da etapa. Regras finais em `skill/references/sidebar.md`; três exemplos v1 promovidos a golden, incluindo `shared/`.

## Direção confirmada pelo usuário

A sidebar deve se adaptar ao pedido do produto, com três referências de estrutura. Não impor uma única composição a todos os produtos.

### Imagem 1 — Simples e minimalista

- **Pedido:** “sidebar mais simples e minimalista conforme o pedido do produto”.
- **Observado na referência:** superfície limpa, ícones de traço com rótulos, grupos expansíveis, subitens indentados com linha-guia, contadores discretos e ajuda/conta no rodapé.
- **Interpretação para teste:** navegação em uma coluna, com hierarquia legível e poucos elementos decorativos; incluir apenas recursos necessários ao produto.
- O amarelo-lima do item ativo é parte da imagem, não uma escolha de cor aprovada para a skill.

### Imagem 2 — Trilho de módulos + painel contextual

- **Pedido:** ícones separados em uma “subsidebar”, dividindo funções diferentes por ícone; usuário gostou dessa ideia.
- **Observado na referência:** trilho estreito de ícones à esquerda e painel adjacente de mensagens, com título, contador, filtro e lista contextual.
- **Interpretação para teste:** cada ícone seleciona um módulo; o painel adjacente apresenta a navegação ou o conteúdo contextual desse módulo. Não confundir com o estado recolhido de uma sidebar convencional.
- A referência mostra mensagens, mas isso não obriga todos os módulos a usar lista de mensagens, filtros ou ação de adicionar.
- Roxo, sombras e botão circular da imagem não foram aprovados como regras visuais.

### Imagem 3 — Navegação com perfil do usuário

- **Pedido:** base para quando o produto precisar de sidebar com foto de perfil do usuário.
- **Observado na referência:** perfil no rodapé, foto/nome/cargo quando expandida e foto quando recolhida; busca, grupos de navegação, submenus e versões clara/escura; submenu em painel flutuante no estado recolhido.
- **Interpretação para teste:** conta identificável no rodapé, sem transformar a foto em elemento decorativo dominante. Perfil é condicional à necessidade do produto, não obrigatório em toda sidebar.
- Recolhimento, painel flutuante, busca e indicador de presença são comportamentos observados, ainda sujeitos a confirmação.

## Base existente a preservar nos testes

- Usar tipografia, cores e temas consolidados no header (`skill/references/cores.md`, `skill/tokens.css`), em vez de copiar as paletas das imagens.
- As referências podem compartilhar recursos: uma sidebar minimalista também pode ter perfil. As três direções não precisam ser mutuamente exclusivas.
- Distinguir preferência expressa, leitura da imagem e proposta de implementação; os detalhes observados não equivalem a aprovação.

## Decisões finais

1. Produto e conteúdo de exemplo: **definido — Em Dia, aplicativo de gestão financeira individual**, com boletos, contas, visão geral, ajustes e perfil com nome/foto editáveis.
2. Item ativo: fundo neutro sutil + peso 600 + marcador lateral de 2 px; manter tokens já aprovados, sem copiar as paletas das imagens.
3. Recolhimento: **hover obrigatório nas três**. Desktop recolhido abre ao passar o mouse e fecha ao sair sem seleção; foco de teclado também abre. Seleção fixa a expansão durante a sessão, botão de recolher libera. No modular, os ícones trocam o módulo por clique. Submenus flutuantes não fazem parte deste escopo aprovado.
4. Mobile: até 760 px, drawer por toque com overlay, Escape e contenção de foco; troca de módulo pelo trilho.
5. Perfil: nome editável e foto local editável/removível, com iniciais quando ausente. Perfil permanente no rodapé é condicional ao modelo. Busca e presença não são requisitos universais; não ficaram decisões de implementação pendentes nesta etapa.

## Próximo passo

Iniciar **1.3 — Footer**, com levantamento em `docs/levantamentos/footer.md`. Servidor local compartilhado da porta 4173 encerrado a pedido do usuário; arquivos e capturas preservados.

## Variantes v1 — Em Dia

Briefing comum: `benchmark/inputs/sidebar-em-dia.md`.

| Caso golden | Direção | Recursos aprovados |
|------|---------|------------------|
| `sidebar-01-minimal` | Uma coluna | ícone + rótulo, grupos Principal/Pessoal, perfil acessível sem bloco permanente no rodapé |
| `sidebar-02-modular` | Trilho + painel contextual | módulos Finanças/Área pessoal, itens trocados conforme o módulo |
| `sidebar-03-perfil` | Perfil no rodapé | nome e avatar, recolhimento manual no desktop, rótulos acessíveis no estado recolhido |

Outputs: `benchmark/components/sidebar/outputs/v1/`. CSS e JS compartilhados em `shared/` para manter os mesmos recursos nas três variantes.

Funcionalidades: cadastro manual de boletos e contas, baixa como pago, filtros por situação, resumo calculado dos lançamentos, categorias, tema persistente, edição de nome, upload/remoção de foto com redimensionamento local e persistência em `localStorage`. Sem backend, sincronização, importação de boleto ou pagamento real. O perfil começa com iniciais; o usuário pode enviar a própria foto.

Validação: capturas em 1440/768/390 e estados declarados em `cases.json`; teste funcional isolado em `benchmark/test-sidebar.mjs`, resultado em `benchmark/scores/sidebar/v1/functional.json`. Auditoria estática em `benchmark/scores/sidebar/v1/summary.json` (não substitui a crítica visual nem verifica toda a interface gerada por JS).

Galeria: `benchmark/screenshots/sidebar/index.html`. Os links ao final de cada protótipo permitem alternar entre as variantes; em HTTP na mesma origem, os dados locais são compartilhados. A navegação por `file://` depende das regras de armazenamento do navegador.

## Origem das referências

Três imagens anexadas à conversa em 2026-11-28, na ordem acima. Arquivos originais ainda não salvos no projeto; não há cópias locais apontadas por este levantamento.
