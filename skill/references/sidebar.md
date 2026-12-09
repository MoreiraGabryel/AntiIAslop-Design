# Sidebar

Status: **fechado em 2026-11-28 — etapa 1.2**. Os três modelos v1 do Em Dia foram aprovados pelo usuário, incluindo a interação por mouse. Não impor um único modelo a todo produto.

## Objetivo
Navegação lateral de aplicação de produto (app shell). Deve ser densa o suficiente para uso diário e clara na hierarquia.

## Princípios
- Larguras aprovadas: coluna simples/perfil 248 px (216 px entre 761–1100), recolhida em 72 px; modular 304 px (268 px entre 761–1100), com trilho permanente de 64 px.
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
- Itens de navegação com altura mínima de 40 px; módulos no trilho com alvos de 44 px.
- Contador ou badge discreto para notificações.
- **Minimalista:** coluna única, ícones de traço e rótulos, grupos Principal/Pessoal; perfil acessível sem bloco obrigatório no rodapé.
- **Modular:** trilho permanente de módulos e painel contextual adjacente. Selecionar um módulo troca os itens desse painel; não confundir essa arquitetura com simples recolhimento.
- **Com perfil:** foto ou iniciais no rodapé, nome e identificação quando expandida; avatar preservado ao recolher. Nome e foto editáveis quando o produto oferecer perfil.
- Item ativo com fundo neutro sutil, peso 600 e marcador lateral de 2 px. Não copiar o amarelo, roxo ou azul das imagens: usar Geist e os tokens de cor aprovados.
- Expandir com transição de 220 ms e respeitar redução de movimento. No mobile (até 760 px), usar drawer com overlay, fechamento por toque/Escape e contenção de foco.
- Busca, presença, submenus e contadores extras não são obrigatórios: só incluir quando o conteúdo do produto exigir. Os exemplos golden desta etapa não incluem submenus flutuantes.

## Checklist
- [x] Item ativo distinguível sem depender só de cor.
- [x] Recolhível; seleção mantém expansão durante a navegação na sessão.
- [x] Em mobile, vira drawer com overlay.
- [x] Nas três variantes, expande ao passar o mouse e recolhe ao sair sem selecionar.
- [x] Foco por teclado também revela a navegação; mobile não depende de hover.

## Regras aprendidas
- **2026-11-28 — interação comum às três estruturas:** desktop começa recolhido e expande ao entrar com o mouse; sair sem escolher nada recolhe novamente. O item da página atual, por si só, não mantém o painel aberto.
- Selecionar uma opção da sidebar fixa a expansão durante a sessão; o controle de recolher libera essa fixação. Comportamento incluído na aprovação final dos três modelos.
- A abertura transitória não é salva em `localStorage`. Teclado revela os rótulos ao receber foco; mobile mantém drawer por toque e Escape.
- Histórico em `CHANGELOG.md`.

## Exemplos golden e evidências

Base: `benchmark/components/sidebar/outputs/v1/`.
- `sidebar-01-minimal/index.html` — minimalista.
- `sidebar-02-modular/index.html` — trilho + painel contextual.
- `sidebar-03-perfil/index.html` — com perfil.
- `shared/app.css` e `shared/app.js` fazem parte dos três exemplos aprovados; preservar junto aos HTMLs.

Auditoria: `benchmark/scores/sidebar/v1/summary.json` — 0 sinais estáticos; análise estática não cobre toda a interface gerada por JS. Testes funcionais aprovados nas três variantes em `functional.json`, incluindo hover/saída/seleção, foco, cadastro, perfil, persistência e responsivo. Capturas e aprovação visual complementam a auditoria: `benchmark/screenshots/sidebar/index.html`, em 1440/768/390 e estados adicionais, sem scroll horizontal da página.

Etapa congelada. Mudanças posteriores exigem motivo explícito e regressão dos três exemplos; não alterar os golden durante o trabalho de footer.
