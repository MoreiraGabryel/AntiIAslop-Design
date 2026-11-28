# Cor e temas

> **Fechado em 2026-11-18.** Base explícita do sistema. Tudo sai de `skill/tokens.css`; nenhum hex é escrito direto no componente.
> Regra de ouro: **uma família neutra quente + um accent + três semânticas**. Nada de paleta arco-íris.

## O sistema

| Camada | Papel | Quantos |
|---|---|---|
| Neutra quente | fundo, superfície, borda, texto, texto secundário | uma única rampa, do papel ao quase-preto |
| Accent (teal) | ação primária, link ativo, foco | um só |
| Semânticas | sucesso, atenção, erro | três, só para estado |

O neutro é **quente** (tem amarelo/vermelho no matiz, não é cinza puro). É o que faz a interface parecer impressa em vez de gerada.

## Rampa neutra

| Token | Hex | Uso |
|---|---|---|
| `--neutral-0` | `#ffffff` | superfície no claro |
| `--neutral-50` | `#fafaf9` | fundo da página no claro |
| `--neutral-100` | `#f4f2ee` | texto no escuro |
| `--neutral-200` | `#e7e5e4` | borda no claro |
| `--neutral-300` | `#d6d2c8` | borda forte / foco no escuro |
| `--neutral-400` | `#a8a29e` | texto secundário no escuro |
| `--neutral-500` | `#78716c` | texto terciário no escuro |
| `--neutral-600` | `#57534e` | texto secundário no claro |
| `--neutral-700` | `#44403c` | borda forte no escuro |
| `--neutral-800` | `#2a2825` | borda no escuro |
| `--neutral-900` | `#1c1917` | texto no claro / superfície no escuro |
| `--neutral-950` | `#0f0e0c` | fundo no escuro |

Não invente cinzas fora desta rampa. Se faltar um tom, ajuste a rampa — não o componente.

## Rampa teal (accent)

| Token | Hex | Uso |
|---|---|---|
| `--teal-50` | `#f0fdfa` | fundo de accent sutil |
| `--teal-100` | `#ccfbf1` | apoio |
| `--teal-200` | `#99f6e4` | borda de accent sutil |
| `--teal-300` | `#5eead4` | destaque sobre fundo escuro |
| `--teal-500` | `#14b8a6` | referência |
| `--teal-600` | `#0d9488` | referência |
| `--teal-700` | `#0f766e` | **accent padrão no claro** |
| `--teal-800` | `#115e59` | hover escuro do accent |
| `--teal-900` | `#134e4a` | pressionado |

## Semânticas

| Estado | Claro | Escuro | Fundo sutil (claro / escuro) |
|---|---|---|---|
| Sucesso | `#15803d` | `#4ade80` | `#f0fdf4` / `#12241a` |
| Atenção | `#92400e` | `#fbbf24` | `#fffbeb` / `#241d0d` |
| Erro | `#b91c1c` | `#f87171` | `#fef2f2` / `#2a1515` |

Só para estado real: confirmação, aviso, erro, validação. **Nunca** para decorar KPI, chip, ícone de card ou série de gráfico.

## Tema claro (padrão)

| Token | Valor | Papel |
|---|---|---|
| `--color-bg` | `#fafaf9` | fundo da página e do header |
| `--color-surface` | `#ffffff` | cards, painéis, menus |
| `--color-border` | `#e7e5e4` | separador de 1 px |
| `--color-border-strong` | `#d6d2c8` | limite de campo/controle |
| `--color-text` | `#1c1917` | texto principal |
| `--color-muted` | `#57534e` | texto secundário |
| `--color-faint` | `#a8a29e` | **só decoração** — nunca texto |
| `--color-accent` | `#0f766e` | ação primária |
| `--color-accent-text` | `#ffffff` | texto sobre o accent |
| `--color-accent-hover` | `#0d655f` | CTA em hover (−14%) |
| `--color-accent-active` | `#0c5e58` | CTA pressionado (−20%) |
| `--color-accent-subtle` | `#f0fdfa` | fundo de destaque raro |
| `--color-accent-border` | `#99f6e4` | borda de destaque raro |
| `--color-focus` | `#0f766e` | anel de foco |

## Tema escuro

Quase monocromático: o accent deixa de ser teal e vira **claro** (`#e9e6df`), então o CTA é branco com texto escuro.

| Token | Valor | Papel |
|---|---|---|
| `--color-bg` | `#0f0e0c` | fundo |
| `--color-surface` | `#1c1917` | cards, painéis |
| `--color-border` | `#2a2825` | separador |
| `--color-border-strong` | `#44403c` | limite de campo |
| `--color-text` | `#f4f2ee` | texto principal |
| `--color-muted` | `#a8a29e` | texto secundário |
| `--color-faint` | `#78716c` | só decoração |
| `--color-accent` | `#e9e6df` | CTA branco |
| `--color-accent-text` | `#14120f` | texto sobre o CTA |
| `--color-accent-hover` | `#c8c6c0` | hover |
| `--color-accent-active` | `#bab8b2` | pressionado |
| `--color-focus` | `#d6d2c8` | anel de foco |

Aplicação: `prefers-color-scheme` por padrão, `data-theme="dark"` para escolha manual, `data-theme="light"` para forçar claro. Os dois blocos precisam existir (mídia + atributo), com os mesmos valores.

## Tons de interação

Explícitos, sem `color-mix`, para não depender de mistura em tempo de execução:

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--color-hover` | `#eae9e6` | `#1f1e1c` | fundo de ícone em hover (≈7% do texto) |
| `--color-active` | `#e2e0dc` | `#282725` | ícone pressionado (≈11%) |
| `--color-row-hover` | `#f8f7f6` | `#22201d` | linha de tabela/lista em hover (≈3%) |

## Contraste medido

WCAG AA: 4,5:1 para texto normal, 3:1 para texto grande e para limite de controle.

| Par | Claro | Escuro |
|---|---|---|
| texto / fundo | **16,7:1** | **17,3:1** |
| texto / superfície | **17,5:1** | **15,6:1** |
| secundário / fundo | **7,3:1** | **7,7:1** |
| secundário / superfície | **7,6:1** | **6,9:1** |
| texto do accent / accent | **5,5:1** | **15,0:1** |
| accent / fundo | **5,2:1** | **15,5:1** |
| foco / fundo | **5,2:1** | **12,8:1** |
| sucesso / fundo | **4,8:1** | **11,1:1** |
| atenção / fundo | **6,8:1** | **11,6:1** |
| erro / fundo | **6,2:1** | **7,0:1** |
| texto / hover | 14,4:1 | 14,9:1 |
| secundário / hover | 6,3:1 | 6,6:1 |

Observações:

- `--color-faint` no claro dá **2,4:1** — por isso é proibido como texto. Serve para ícone decorativo, divisor e placeholder de gráfico.
- A borda de 1 px (`--color-border`, ≈1,2:1) é **separador visual**, não limite de controle. Campo de formulário usa `--color-border-strong`; se a borda for a única indicação de um controle, ela precisa de 3:1.
- O CTA claro fecha em 5,5:1 — passa AA, mas é o piso aceitável para texto pequeno. Não clareie o teal sem recalcular.

## Regras de uso

1. **Um accent por tela.** Accent no CTA primário, no link ativo e no foco. Se aparecer em quatro lugares, deixou de ser accent.
2. **Accent nunca é fundo de área grande** (hero, sidebar, faixa). No máximo `accent-subtle`.
3. **Semântica só para estado.** Sucesso verde, atenção âmbar, erro vermelho. Nunca em KPI, chip, tag ou série de gráfico.
4. **Uma cor de texto por hierarquia**: `text` para o principal, `muted` para apoio. `faint` não é texto.
5. **Sem gradiente, neon, glow ou cor saturada sobre preto.** O escuro é monocromático de propósito.
6. **Borda antes de sombra.** `--shadow-sm` no máximo; sombra nunca no header.
7. **Contraste é requisito, não estética.** Texto pequeno ≥ 4,5:1; grande ≥ 3:1.
8. **Nunca escreva hex no componente.** Se precisar de um tom novo, ele entra na rampa.

## Trocar o accent

Para sair do teal mantendo a harmonia, mexa só nestes tokens:

```css
:root {
  --color-accent: <novo 700>;
  --color-accent-text: <branco ou quase-preto, o que passar 4,5:1>;
  --color-accent-hover: <novo 750, ~14% mais escuro>;
  --color-accent-active: <novo 800, ~20% mais escuro>;
  --color-accent-subtle: <novo 50>;
  --color-accent-border: <novo 200>;
  --color-focus: <novo 700>;
}
```

No escuro, o accent continua **claro** (`#e9e6df` e a escala de hover correspondente), independentemente do matiz do claro. Depois de trocar, recalcule a tabela de contraste — principalmente `accent-text/accent`.

## Do / Don't

**Faça**
- Neutro quente em toda a interface, inclusive bordas e sombras.
- Um teal só, com hover e pressed explícitos.
- Semânticas reservadas para estado.
- Escuro monocromático com CTA branco.
- Testar os dois temas com a mesma página, lado a lado.

**Não faça**
- Gradiente roxo/azul, arco-íris em gráfico, chip colorido.
- Verde de "tendência" em KPI, âmbar decorativo, vermelho de marca.
- Accent em link comum (link comum é `text` com sublinhado).
- Cinza puro (`#888`, `#ccc`) no meio da rampa quente.
- Texto em `faint` ou em `border`.
- Mais de um accent competindo na mesma tela.

## Checklist

- [ ] Todos os valores vêm de `skill/tokens.css`.
- [ ] Um accent por tela; semânticas só em estado.
- [ ] Texto ≥ 4,5:1; texto grande ≥ 3:1.
- [ ] `faint` não é usado como texto.
- [ ] Campo de formulário com `border-strong`.
- [ ] Claro e escuro usam o mesmo sistema, com accent claro no escuro.
- [ ] Hover/pressed explícitos, sem depender de `color-mix`.
- [ ] Nenhum gradiente, neon, glow ou sombra pesada.
