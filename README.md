# CHROMATIC

Gerador editorial de paletas de cores para designers e desenvolvedores front-end.

CHROMATIC e um projeto estatico em HTML, CSS e JavaScript puro, pensado para gerar paletas harmonicas, validar contraste, exportar tokens de design e visualizar cores em contexto real de interface, sem framework e sem etapa de build.

## Destaques

- 7 modos de harmonia
- edicao individual e travamento de cores
- exportacao em CSS, SCSS, JSON, Tailwind e tokens semanticos
- analise de contraste WCAG AA
- preview aplicado em componentes de interface
- salvamento local com busca, renomeacao, duplicacao e exclusao
- interface bilingue em portugues e ingles
- layout responsivo para desktop, tablet e mobile
- compativel com GitHub Pages

## Preview

Se quiser publicar screenshots no repositorio, use uma pasta como:

```text
src/assets/screenshots/
```

Sugestoes de captura:

- hero + painel de controle
- paleta ao vivo
- analise de contraste
- preview aplicado
- versao mobile

## Estrutura

```text
chromatic/
├── index.html
├── src/
│   ├── assets/
│   │   └── favicon.svg
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── accessibility.js
│   │   ├── clipboard.js
│   │   ├── export.js
│   │   ├── i18n.js
│   │   ├── main.js
│   │   ├── palette.js
│   │   └── storage.js
│   └── locales/
│       ├── en.json
│       └── pt-BR.json
├── scripts/
│   └── static-server.js
├── tests/
│   └── chromatic.spec.js
├── .editorconfig
├── .gitattributes
├── .gitignore
├── LICENSE
├── package.json
├── playwright.config.js
└── README.md
```

## Como Rodar

### Abrindo direto

```powershell
start index.html
```

### Servidor local

```powershell
npm install
npm run serve
```

Abra:

[http://127.0.0.1:4173](http://127.0.0.1:4173)

## Testes

```powershell
npm test
```

Para abrir a suite em modo visual:

```powershell
npm run test:headed
```

## Publicando no GitHub

### Checklist rapido

- README pronto
- LICENSE MIT
- `.gitignore` cobrindo dependencias e artefatos locais
- `.editorconfig` para padrao de formatacao
- `.gitattributes` para normalizacao de fim de linha
- projeto estatico compativel com GitHub Pages

### Passo a passo

1. Crie um repositorio no GitHub.
2. No terminal, dentro de `C:\dev\chromatic`, rode:

```powershell
git add .
git commit -m "Prepare CHROMATIC for GitHub"
git branch -M main
git remote add origin <URL_DO_REPOSITORIO>
git push -u origin main
```

3. No GitHub, abra `Settings > Pages`.
4. Em `Build and deployment`, escolha:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - `Folder`: `/ (root)`

## Sugestao de Metadados no GitHub

- Repository name: `chromatic`
- Description: `Editorial color palette generator with accessibility analysis and export-ready design tokens.`
- Topics: `color-palette`, `design-tokens`, `accessibility`, `vanilla-javascript`, `github-pages`, `ui-tool`

## Modulos

- `src/js/palette.js`
  Geracao de paletas, harmonias, nomes de cor e suporte a locks.
- `src/js/storage.js`
  Persistencia com `localStorage` e migracao leve de dados antigos.
- `src/js/i18n.js`
  Carregamento de traducoes, fallback local e aplicacao dos textos na interface.
- `src/js/export.js`
  Geracao dos formatos de exportacao.
- `src/js/accessibility.js`
  Luminancia relativa, contraste, WCAG AA e sugestao de melhor cor de texto.
- `src/js/clipboard.js`
  Copia para area de transferencia com fallback.
- `src/js/main.js`
  Orquestracao da interface, renderizacao e eventos.

## Roadmap

- importacao de tokens colados
- download de arquivos exportados
- comparacao entre paletas
- simulacao de daltonismo
- mais estrategias de tokens semanticos

## English

CHROMATIC is a static editorial-style color palette generator built with plain HTML, CSS, and JavaScript. It includes harmony-based palette generation, accessibility checks, export-ready design tokens, bilingual UI, local persistence, and a responsive interface ready for GitHub Pages.

### Run locally

```powershell
npm install
npm run serve
```

### Run tests

```powershell
npm test
```

## License

MIT. See [LICENSE](./LICENSE).
