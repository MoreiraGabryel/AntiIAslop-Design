# Fontes

Arquivos locais, variáveis (eixo `wght`), subset latino. Nenhuma dependência de CDN em tempo de execução.

| Família | Arquivo | Origem | Licença |
|---------|---------|--------|---------|
| Geist | `geist-latin.woff2` | `@fontsource-variable/geist@5` (jsDelivr) | SIL OFL 1.1 — `LICENSE-geist.txt` |
| Instrument Sans | `instrument-sans-latin.woff2` | `@fontsource-variable/instrument-sans@5` (jsDelivr) | SIL OFL 1.1 — `LICENSE-instrument-sans.txt` |

Carregamento: `skill/fonts.css` define os `@font-face` e as variáveis `--font-geist` e `--font-instrument`. A escolha final substitui `--font-sans` em `skill/tokens.css`.

Para trocar por outra família: baixar o `.woff2` variável (subset latino), registrar em `fonts.css` e manter o nome da licença ao lado do arquivo.
