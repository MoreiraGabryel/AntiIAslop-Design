# Levantamento — Footer

Status: **v1 de site público implementada em 2026-12-09, aguardando crítica visual**. Nenhuma variante de footer aprovada ainda.

Referências recebidas em **2026-12-09**. A numeração do texto não corresponde perfeitamente aos anexos; identificação abaixo pelo conteúdo visual, sem inventar elementos pouco legíveis.

## Direções solicitadas

### Rodapé claro com ícones discretos — About / Useful Links / Contact

- Estrutura leve, colunas por assunto, contato e redes sociais com ícones contornados/monocromáticos e fundo transparente.
- Pedido do usuário: ícones com cor transparente. Para o teste, interpretar como acabamento discreto e ausência de bloco sólido; não reduzir a opacidade a ponto de prejudicar o contraste. Confirmar o efeito visual na revisão.
- Newsletter aparece como variação na referência, não requisito universal. Deve ter validação e retorno de envio se incluída; em demonstração, avisar que não há inscrição real.

### Rodapé de produto com grupos de links — WorkScale

- Marca e descrição à esquerda, links agrupados por função à direita; hierarquia limpa e ícones/logotipos discretos.
- Usuário indicou esta direção como exemplo mobile; o anexo aparece em composição desktop, portanto o comportamento mobile ainda deve ser demonstrado, não inferido como aprovado.
- Proposta para mobile a validar: empilhar marca/contato e depois grupos legíveis; testar grupos expansíveis apenas se o volume de links justificar.
- A faixa de logos e o CTA acima do footer são seções adjacentes; não obrigatórios em todo rodapé. Não inventar clientes/parcerias.

### Composição compacta ligada ao produto — Bite Me!

- Referência visual de CTA com imagens do produto e rodapé compacto com marca, contato e navegação curta.
- A cor vinho, as imagens de comida e a curvatura do CTA pertencem àquela marca; não substituem automaticamente os tokens aprovados.
- O print não permite identificar meios de pagamento com segurança. A intenção de incluir pagamentos/selos é registrada pelo pedido explícito e pela referência AURA abaixo.

### Contato, pagamentos e área de ícones/selos — AURA

- Contatos acionáveis, grupos institucionais, redes sociais e faixa de marcas de pagamento; contraste entre superfície clara de contato e rodapé escuro.
- Área de marcas deve ser extensível: meios de pagamento aceitos, ícones de recursos, certificações ou selos pertinentes ao produto — não só bandeiras.
- Só exibir pagamentos realmente aceitos e selos/certificações comprovados. Em protótipo, identificar como exemplo, sem sugerir certificação ou integração real.
- Ícones informativos têm nome acessível e não recebem aparência de botão se não houver ação. Links de contato usam destino adequado (`mailto:`, `tel:`) quando os dados forem válidos.

## Interação comum solicitada

Todas as composições devem incluir os estados pertinentes: hover em dispositivos com mouse, foco visível por teclado, pressionado/ativo, desabilitado quando aplicável, validação/erro e confirmação nas ações. No toque, nenhuma função pode depender exclusivamente de hover. Transições discretas com tokens existentes e respeito a `prefers-reduced-motion`.

Não animar tudo por decoração: a interação deve mostrar o alvo, a seleção ou o resultado. Links, botões, formulários e eventuais disclosures precisam funcionar; ícones/selos estáticos não precisam virar controles.

## Referências encaminhadas para etapas futuras

O anexo **RevoNest** reúne dashboard e header de produto. Pedido registrado em `docs/levantamentos/dashboard.md`: gráficos, melhorias/gastos, scorecards que reagem a eventos definidos e uma nova vertente de header. Não implementar dashboard junto ao bloco de footer nem alterar os golden já aprovados.

## Objetivo

Definir os modelos de rodapé conforme a necessidade do produto, preservando Geist, os tokens de cor e a hierarquia discreta já aprovados. Não inferir preferência de footer a partir da aprovação dos modelos de sidebar.

## Pontos a definir com o usuário

1. Referências visuais: recebidas acima; aguardar crítica sobre os exemplos implementados antes de fechar regras de composição.
2. Contexto: site/landing, aplicativo logado ou variantes para ambos?
3. Conteúdo: marca, frase curta, links por coluna, redes sociais, contato, copyright, privacidade e termos — quais são necessários?
4. Densidade: uma faixa compacta, poucas colunas ou rodapé editorial mais amplo?
5. Recursos condicionais: newsletter, idioma, tema ou status — somente se houver necessidade explícita; não acrescentar por decoração.
6. Mobile: links em lista ou grupos expansíveis; ordem das informações.

## Próximo passo

Usuário escolheu **site público do Em Dia** e pediu commit/push sem coautoria. Primeiro bloco criado em `benchmark/components/footer/outputs/v1/footer-01-publico/`; referências desta versão em `skill/references/footer-publico-v1.md`. Testes em `benchmark/test-footer.mjs`, auditoria e evidências em `benchmark/scores/footer/v1/`.

Entregar URL e instruções de teste e aguardar avaliação visual antes de gerar outra variante. A etapa só fecha com aprovação explícita, regras consolidadas e exemplo golden. Os três modelos de sidebar continuam congelados.

Referência inicial (ainda esqueleto): `skill/references/footer.md`.
