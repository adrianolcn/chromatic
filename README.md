# 🎨 CHROMATIC

**Um gerador editorial de paletas de cores para designers, devs front-end e pessoas que já sofreram escolhendo “só mais um tom de azul”.**

O **CHROMATIC** é um projeto estático feito com **HTML, CSS e JavaScript puro**, sem framework, sem build obrigatória e sem firula desnecessária.

Ele foi criado para gerar paletas harmônicas, analisar contraste, exportar tokens de design e ajudar a visualizar cores em um contexto real de interface. Tudo isso com uma estética editorial, responsiva e bilíngue.

---

## ✨ O que ele faz?

- 🎛️ Gera paletas com **7 modos de harmonia**
- 🎨 Permite escolher uma cor base
- 🔢 Controla a quantidade de cores da paleta
- 📋 Copia cores rapidamente para a área de transferência
- ♿ Analisa contraste com foco em acessibilidade
- 🧪 Ajuda a validar combinações de texto e fundo
- 👁️ Simula três tipos de daltonismo sobre a paleta
- 📦 Exporta tokens em:
  - CSS
  - SCSS
  - JSON
  - Tailwind
  - Tokens semânticos
- 💾 Salva paletas localmente
- 🔎 Permite buscar paletas salvas
- 🌎 Possui interface em **português** e **inglês**
- 📱 Funciona bem em desktop, tablet e mobile
- 🚀 Pode ser publicado facilmente no GitHub Pages

---

## 🧠 Por que esse projeto existe?

Porque escolher cores parece simples até você perceber que:

> “Esse botão está bonito, mas ninguém consegue ler.”

O **CHROMATIC** nasceu para transformar escolha de cores em uma experiência mais prática, visual e consciente.

Ele não apenas gera combinações bonitas, mas também ajuda a pensar em **contraste**, **uso real em interface** e **tokens reutilizáveis** para projetos front-end.

---

## 🧰 Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript Vanilla
- LocalStorage
- i18n com arquivos JSON
- Playwright para testes
- GitHub Pages para publicação

Sem React.  
Sem Vue.  
Sem Angular.  
Sem build misteriosa.  

Só o navegador, o código e a paleta acontecendo.

---

## 📁 Estrutura do projeto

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

---

## 🚀 Como rodar

### Abrindo direto no navegador

```powershell
start index.html
```

### Usando servidor local

```powershell
npm install
npm run serve
```

Depois, acesse:

```text
http://127.0.0.1:4173
```

---

## 🧪 Testes

Para rodar os testes:

```powershell
npm test
```

Para abrir a suíte em modo visual:

```powershell
npm run test:headed
```

---

## 🌎 Internacionalização

O projeto possui suporte a dois idiomas:

- 🇧🇷 Português do Brasil
- 🇺🇸 Inglês

A interface usa arquivos separados de tradução em:

```text
src/locales/pt-BR.json
src/locales/en.json
```

A troca de idioma acontece diretamente pela interface, mantendo o projeto mais acessível para diferentes públicos e também mais apresentável em portfólio.

---

## 🧩 Módulos principais

### `src/js/palette.js`

Responsável pela geração das paletas, modos de harmonia, nomes de cores e regras principais de composição.

### `src/js/storage.js`

Cuida da persistência local das paletas usando `localStorage`.

### `src/js/i18n.js`

Gerencia o carregamento dos idiomas, fallback de textos e aplicação das traduções na interface.

### `src/js/export.js`

Gera os formatos de exportação para CSS, SCSS, JSON, Tailwind e tokens semânticos.

### `src/js/accessibility.js`

Calcula luminância relativa, contraste e apoio à validação de acessibilidade.

### `src/js/clipboard.js`

Permite copiar cores e tokens para a área de transferência, com fallback quando necessário.

### `src/js/main.js`

Orquestra a interface, eventos, renderização e comunicação entre os módulos.

---

## 📦 Publicando no GitHub Pages

### Checklist rápido

Antes de publicar, confira:

- [ ] README revisado
- [ ] LICENSE adicionada
- [ ] `.gitignore` configurado
- [ ] `.editorconfig` presente
- [ ] `.gitattributes` presente
- [ ] Projeto funcionando localmente
- [ ] Testes executando corretamente
- [ ] Estrutura compatível com GitHub Pages

### Passo a passo

Crie um repositório no GitHub e, dentro da pasta do projeto, rode:

```powershell
git add .
git commit -m "Prepare CHROMATIC for GitHub"
git branch -M main
git remote add origin <URL_DO_REPOSITORIO>
git push -u origin main
```

Depois, no GitHub:

1. Abra **Settings**
2. Vá até **Pages**
3. Em **Build and deployment**, selecione:
   - **Source:** Deploy from a branch
   - **Branch:** main
   - **Folder:** `/ (root)`

Pronto.  
Seu gerador de paletas já pode brilhar na internet.

---

## 🏷️ Sugestão de metadados para o GitHub

### Repository name

```text
chromatic
```

### Description

```text
Editorial color palette generator with accessibility analysis and export-ready design tokens.
```

### Topics

```text
color-palette
design-tokens
accessibility
vanilla-javascript
github-pages
frontend
ui-tool
i18n
```

---

## 🛣️ Roadmap

Algumas ideias para próximas versões:

- Importação de tokens colados
- Download direto dos arquivos exportados
- Comparação entre paletas
- Mais estratégias para tokens semânticos
- Histórico de paletas geradas
- Modo favorito para destacar combinações especiais
- Melhorias nos testes automatizados

---

## 🇺🇸 English

**CHROMATIC** is a static editorial-style color palette generator built with plain HTML, CSS, and JavaScript.

It helps designers and front-end developers generate harmonic palettes, check accessibility contrast, export design tokens, save palettes locally and switch between Portuguese and English.

### Run locally

```powershell
npm install
npm run serve
```

### Run tests

```powershell
npm test
```

---

## 📄 License

MIT. See [LICENSE](./LICENSE).

---

Made with colors, contrast and a healthy fear of unreadable buttons.
