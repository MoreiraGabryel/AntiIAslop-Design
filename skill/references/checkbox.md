# Checkbox

## Objetivo
Controle de seleção booleana ou de múltipla escolha. Deve ser preciso, acessível e visualmente sóbrio.

## Princípios
- Caixa de tamanho compatível com o texto (cerca de 16–18 px), cantos levemente arredondados, consistentes com o restante do sistema.
- Estados nítidos: não marcado, marcado, indeterminado, desabilitado, foco visível.
- Rótulo clicável inteiro, com área de toque mínima de 40 px em mobile.
- Usar `<input type="checkbox">` nativo estilizado ou componente com ARIA equivalente.

## Anti-padrões (slop)
- Check com emoji ✅ ou ícone colorido sem função.
- Caixa com sombra e gradiente.
- Estado marcado só por cor, sem diferença de forma.

## Padrões aceitos
- Marca em SVG de traço simples, cor de contraste com o fundo.
- Transição curta (150 ms) entre estados.

## Checklist
- [ ] Foco visível por teclado.
- [ ] Estados distinguíveis sem cor.
- [ ] Rótulo associado via `for` ou elemento envolvente.

## Regras aprendidas
Ver `CHANGELOG.md`.
