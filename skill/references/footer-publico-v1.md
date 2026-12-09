# Footer de site público — Em Dia v1

Status: **candidato em 2026-12-09; aguarda avaliação visual do usuário**. Não é golden nem substitui a referência geral de footer.

## Origem das decisões

| Referência enviada | O que esta versão aproveita | Limite |
|-------------------|----------------------------|--------|
| About / Useful Links / Contact | colunas discretas, contato com ícone de traço, superfície limpa e ícones de fundo transparente | a transparência está no fundo; texto/traço mantém contraste, sem opacidade baixa |
| WorkScale | marca/descrição e grupos curtos de navegação | mobile é adaptação proposta, não cópia de comportamento mostrado no print desktop |
| AURA | faixa inferior extensível com ícones e informação do produto | sem bandeiras ou certificações fictícias; neste produto mostra cadastro manual, dados locais e suporte a desktop/celular |
| Bite Me! | fechamento associado ao contexto do produto | sem copiar comida, cores ou curvas do CTA; CTA final com imagem fica para outra variante, se solicitado |

Os arquivos originais das imagens não estão salvos no repositório. A descrição e a rastreabilidade estão em `docs/levantamentos/footer.md`; não alegar que os anexos foram empacotados.

## Composição implementada

- Container de 1200 px úteis, bordas sutis, Geist, neutros quentes e accent dos tokens existentes.
- Quatro áreas: marca/apresentação, produto, informações e contato. Navegação curta, sem acordeões desnecessários.
- Até 1000 px: grade em duas colunas. Até 600 px: marca e contato em largura total, dois grupos de links lado a lado; faixa informativa e linha final empilhadas.
- Copyright identifica **MoreiraGabryel** como criador. Sem créditos/coautoria de assistentes.
- Marca e contato com hover/pressionado; links com destaque discreto; foco visível; alvos de toque ampliados no mobile; movimento reduzido respeitado.
- Privacidade/termos em diálogos nativos com fechamento por Escape e retorno de foco. Contato valida e confirma apenas o teste, sem envio/armazenamento de e-mail ou mensagem.
- Tema segue a preferência inicial do sistema e permite escolha persistente. Links levam a seções reais, ao app demonstrativo ou ao GitHub do criador.
- A faixa de ícones é informativa, não conjunto de botões. Selos e pagamentos reais só entram quando forem verdadeiros e pertinentes ao produto.

## Arquivos e validação

- Exemplo: `benchmark/components/footer/outputs/v1/footer-01-publico/` (HTML, CSS, JS).
- Briefing: `benchmark/inputs/footer-em-dia-publico.md`.
- Casos/estados: `benchmark/components/footer/cases.json`.
- Auditoria: `benchmark/scores/footer/v1/summary.json` — 0 sinais estáticos, ainda exige crítica visual.
- Testes: `npm run test:footer`; resultado em `benchmark/scores/footer/v1/functional.json`.
- Capturas: 1440/768/390, hover, tema escuro e diálogos; galeria em `benchmark/screenshots/footer/index.html`. PNGs são locais e ignorados pelo Git conforme configuração existente; regenerar com `node benchmark/run.mjs footer --shoot`.

Gráficos/scorecards e o novo header de produto pertencem ao levantamento `docs/levantamentos/dashboard.md`; não foram implementados neste bloco. Header/sidebar golden preservados.
