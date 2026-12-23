(function () {
  const Chromatic = (window.Chromatic = window.Chromatic || {});

  const fallbackLocales = {
    en: {
      pageTitle: "CHROMATIC — Color Palette Generator",
      metaDescription: "CHROMATIC is a responsive, editorial-style color palette generator with accessibility insights and export-ready design tokens.",
      heroEyebrow: "Issue No. 2 · Product Edition",
      heroDescription: "Generate refined color systems for interfaces, brands, components, and design studies. CHROMATIC blends editorial aesthetics with practical tools for exporting, testing, and comparing palettes.",
      statLabelModes: "Modes",
      statValueModes: "7 harmony recipes",
      statLabelOutput: "Exports",
      statValueOutput: "CSS, SCSS, JSON, Tailwind",
      statLabelStorage: "Workflow",
      statValueStorage: "Save, lock, edit, preview",
      heroNote: "",
      keyboardNote: "Keyboard: <strong>Space</strong> to generate, <strong>S</strong> to save.",
      controlsEyebrow: "Control Room",
      controlsTitle: "Tune the palette",
      controlsNote: "Essential controls for generating, refining, and exporting.",
      labelModeSelect: "Harmony mode",
      labelCountSelect: "Number of swatches",
      labelBaseColor: "Base color",
      baseColorAria: "Choose a base color",
      randomBaseButton: "Random Base",
      labelPaletteName: "Palette name",
      paletteNamePlaceholder: "Name this palette before saving",
      labelExportFormat: "Export format",
      helperTitle: "Quick direction",
      helperCopy: "Use <strong>Complementary</strong> for contrast, <strong>Analogous</strong> for softer systems, and <strong>Monochromatic</strong> when you want one hue stretched across a full interface.",
      previewEyebrow: "Live Palette",
      previewTitle: "Generated spectrum",
      labelVision: "Color vision simulation",
      visionNormal: "Off",
      visionProtanopia: "Protanopia (no red cones)",
      visionDeuteranopia: "Deuteranopia (no green cones)",
      visionTritanopia: "Tritanopia (no blue cones)",
      tapToCopy: "Click or tap any color to copy it",
      chipsCopy: "Swatches and chips copy the HEX code automatically.",
      contrastEyebrow: "Accessibility",
      contrastTitle: "Contrast analysis",
      contrastNote: "Live WCAG AA guidance for each swatch",
      appliedEyebrow: "Applied Preview",
      appliedTitle: "See the palette in context",
      appliedNote: "A small interface preview that adapts as the palette changes",
      archiveEyebrow: "Archive",
      savedTitle: "Saved palettes",
      labelSearchSaved: "Search saved palettes",
      searchSavedPlaceholder: "Search by palette name",
      footerLeft: "Static HTML, CSS, and JavaScript",
      footerRight: "Ready for GitHub Pages and direct hosting",
      languageSelector: "Language selector",
      langButtonPt: "Portuguese",
      langButtonEn: "English",
      langNamePortuguese: "Portuguese",
      langNameEnglish: "English",
      generateButton: "Generate Palette",
      saveButton: "Save Palette",
      exportButton: "Export Tokens",
      downloadButton: "Download",
      modeAnalogous: "Analogous",
      modeComplementary: "Complementary",
      modeTriadic: "Triadic",
      modeSplit: "Split-Complementary",
      modeTetradic: "Tetradic",
      modeMonochromatic: "Monochromatic",
      modeRandom: "Random",
      exportFormatCss: "CSS Variables",
      exportFormatScss: "SCSS Variables",
      exportFormatJson: "JSON",
      exportFormatTailwind: "Tailwind Config",
      exportFormatSemantic: "Semantic Tokens",
      paletteSaved: "Palette saved locally",
      storageUnavailable: "Palette kept for this session only: this browser did not allow saving it",
      paletteDeleted: "Palette deleted",
      paletteLoaded: "Palette loaded",
      paletteDuplicated: "Palette duplicated",
      paletteRenamed: "Palette renamed",
      generateFirst: "Generate a palette first",
      nothingToExport: "Generate a palette before exporting",
      copyFailed: "Copy failed on this browser",
      copyValue: "Copied {{value}}",
      exportCopied: "Copied {{format}} to the clipboard",
      exportDownloaded: "Downloaded {{file}}",
      languageChanged: "Language changed to {{language}}",
      noPalettes: "No palettes saved yet. Generate one above and keep your favorites here.",
      noSearchResults: "No saved palette matches this search.",
      paletteWord: "palette",
      palettesWord: "palettes",
      colorsWord: "colors",
      swatchesWord: "swatches",
      baseWord: "base",
      paletteAutoPrefix: "Palette",
      duplicateSuffix: "Copy",
      createdLabel: "Created",
      updatedLabel: "Updated",
      savedTimestampPattern: "{{label}} {{date}}",
      savedSubtitlePattern: "{{mode}} · {{count}} colors",
      paletteMetaPattern: "{{mode}} · {{count}} swatches · base {{base}}",
      renamePrompt: "Rename this palette",
      loadAction: "Load",
      renameAction: "Rename",
      duplicateAction: "Duplicate",
      deleteAction: "Delete",
      exportAction: "Export",
      copyAction: "Copy",
      editAction: "Edit",
      lockAction: "Lock",
      unlockAction: "Unlock",
      swatchLocked: "Locked",
      swatchUnlocked: "Editable",
      swatchHintPattern: "{{state}} · best text: {{text}}",
      textWhiteLabel: "White text",
      textBlackLabel: "Black text",
      aaPass: "AA approved",
      aaFail: "Fails AA",
      suggestedTextLabel: "Suggestion",
      bestTextWhite: "Use white text",
      bestTextBlack: "Use black text",
      previewBadge: "Token preview",
      previewHeadline: "A polished palette should feel ready for an interface, not just a strip of swatches.",
      previewBody: "CHROMATIC turns harmony studies into exportable tokens, accessibility guidance, and reusable visual direction.",
      previewPrimaryButton: "Launch Styles",
      previewSecondaryButton: "View Tokens",
      previewCardLabel: "Interface Card",
      previewCardTitle: "Design system draft",
      previewCardBody: "Preview how hierarchy, buttons, supporting surfaces, and content blocks look together before shipping tokens to code.",
      previewHighlightTitle: "Contrast-aware preview",
      previewHighlightBody: "Text colors adapt automatically to stay legible against the current palette."
    },
    "pt-BR": {
      pageTitle: "CHROMATIC — Gerador de Paletas",
      metaDescription: "CHROMATIC é um gerador responsivo de paletas com análise de acessibilidade e exportação de design tokens.",
      heroEyebrow: "Edição No. 2 · Versão produto",
      heroDescription: "Gere sistemas de cor refinados para interfaces, marcas, componentes e estudos visuais. O CHROMATIC mistura estética editorial com ferramentas práticas para exportar, testar e comparar paletas.",
      statLabelModes: "Modos",
      statValueModes: "7 receitas de harmonia",
      statLabelOutput: "Exportações",
      statValueOutput: "CSS, SCSS, JSON, Tailwind",
      statLabelStorage: "Fluxo",
      statValueStorage: "Salvar, travar, editar, pré-visualizar",
      heroNote: "",
      keyboardNote: "Teclado: <strong>Espaço</strong> para gerar, <strong>S</strong> para salvar.",
      controlsEyebrow: "Controle",
      controlsTitle: "Ajuste a paleta",
      controlsNote: "Controles essenciais para gerar, ajustar e exportar.",
      labelModeSelect: "Modo de harmonia",
      labelCountSelect: "Número de amostras",
      labelBaseColor: "Cor base",
      baseColorAria: "Escolha uma cor base",
      randomBaseButton: "Base aleatória",
      labelPaletteName: "Nome da paleta",
      paletteNamePlaceholder: "Dê um nome para a paleta antes de salvar",
      labelExportFormat: "Formato de exportação",
      helperTitle: "Direção rápida",
      helperCopy: "Use <strong>Complementar</strong> para contraste, <strong>Análogas</strong> para sistemas mais suaves e <strong>Monocromática</strong> quando quiser esticar uma única cor por toda a interface.",
      previewEyebrow: "Paleta ao vivo",
      previewTitle: "Espectro gerado",
      labelVision: "Simulação de daltonismo",
      visionNormal: "Desligada",
      visionProtanopia: "Protanopia (sem cones vermelhos)",
      visionDeuteranopia: "Deuteranopia (sem cones verdes)",
      visionTritanopia: "Tritanopia (sem cones azuis)",
      tapToCopy: "Clique ou toque em uma cor para copiar",
      chipsCopy: "Blocos e chips copiam o código HEX automaticamente.",
      contrastEyebrow: "Acessibilidade",
      contrastTitle: "Análise de contraste",
      contrastNote: "Orientação WCAG AA em tempo real para cada cor",
      appliedEyebrow: "Preview aplicado",
      appliedTitle: "Veja a paleta em contexto",
      appliedNote: "Uma pequena interface de exemplo que muda junto com a paleta",
      archiveEyebrow: "Arquivo",
      savedTitle: "Paletas salvas",
      labelSearchSaved: "Buscar paletas salvas",
      searchSavedPlaceholder: "Buscar pelo nome da paleta",
      footerLeft: "HTML, CSS e JavaScript puros",
      footerRight: "Pronto para GitHub Pages e hospedagem direta",
      languageSelector: "Seletor de idioma",
      langButtonPt: "Português",
      langButtonEn: "Inglês",
      langNamePortuguese: "português",
      langNameEnglish: "inglês",
      generateButton: "Gerar Paleta",
      saveButton: "Salvar Paleta",
      exportButton: "Exportar Tokens",
      downloadButton: "Baixar",
      modeAnalogous: "Análogas",
      modeComplementary: "Complementar",
      modeTriadic: "Triádica",
      modeSplit: "Complementar dividida",
      modeTetradic: "Tetrádica",
      modeMonochromatic: "Monocromática",
      modeRandom: "Aleatória",
      exportFormatCss: "Variáveis CSS",
      exportFormatScss: "Variáveis SCSS",
      exportFormatJson: "JSON",
      exportFormatTailwind: "Config Tailwind",
      exportFormatSemantic: "Tokens semânticos",
      paletteSaved: "Paleta salva localmente",
      storageUnavailable: "Paleta mantida só nesta sessão: o navegador não permitiu salvá-la",
      paletteDeleted: "Paleta excluída",
      paletteLoaded: "Paleta carregada",
      paletteDuplicated: "Paleta duplicada",
      paletteRenamed: "Paleta renomeada",
      generateFirst: "Gere uma paleta primeiro",
      nothingToExport: "Gere uma paleta antes de exportar",
      copyFailed: "Não foi possível copiar neste navegador",
      copyValue: "{{value}} copiado",
      exportCopied: "{{format}} copiado para a área de transferência",
      exportDownloaded: "{{file}} baixado",
      languageChanged: "Idioma alterado para {{language}}",
      noPalettes: "Nenhuma paleta salva ainda. Gere uma acima e guarde suas favoritas aqui.",
      noSearchResults: "Nenhuma paleta salva corresponde a esta busca.",
      paletteWord: "paleta",
      palettesWord: "paletas",
      colorsWord: "cores",
      swatchesWord: "amostras",
      baseWord: "base",
      paletteAutoPrefix: "Paleta",
      duplicateSuffix: "Cópia",
      createdLabel: "Criada",
      updatedLabel: "Atualizada",
      savedTimestampPattern: "{{label}} {{date}}",
      savedSubtitlePattern: "{{mode}} · {{count}} cores",
      paletteMetaPattern: "{{mode}} · {{count}} amostras · base {{base}}",
      renamePrompt: "Renomeie esta paleta",
      loadAction: "Carregar",
      renameAction: "Renomear",
      duplicateAction: "Duplicar",
      deleteAction: "Excluir",
      exportAction: "Exportar",
      copyAction: "Copiar",
      editAction: "Editar",
      lockAction: "Travar",
      unlockAction: "Destravar",
      swatchLocked: "Travada",
      swatchUnlocked: "Editável",
      swatchHintPattern: "{{state}} · melhor texto: {{text}}",
      textWhiteLabel: "Texto branco",
      textBlackLabel: "Texto preto",
      aaPass: "AA aprovado",
      aaFail: "Reprovado no AA",
      suggestedTextLabel: "Sugestão",
      bestTextWhite: "Use texto branco",
      bestTextBlack: "Use texto preto",
      previewBadge: "Preview de tokens",
      previewHeadline: "Uma boa paleta deve parecer pronta para uma interface, e não apenas um conjunto de blocos.",
      previewBody: "O CHROMATIC transforma estudos de harmonia em tokens exportáveis, orientação de acessibilidade e direção visual reutilizável.",
      previewPrimaryButton: "Abrir estilos",
      previewSecondaryButton: "Ver tokens",
      previewCardLabel: "Card de interface",
      previewCardTitle: "Rascunho de design system",
      previewCardBody: "Pré-visualize como hierarquia, botões, superfícies de apoio e blocos de conteúdo convivem antes de levar os tokens para o código.",
      previewHighlightTitle: "Preview com contraste",
      previewHighlightBody: "As cores de texto se adaptam automaticamente para manter legibilidade com a paleta atual."
    }
  };

  const localeSources = {
    en: "src/locales/en.json",
    "pt-BR": "src/locales/pt-BR.json"
  };

  let locales = {};
  let currentLanguage = "en";

  function interpolate(template, params) {
    return String(template).replace(/\{\{(.*?)\}\}/g, (_, key) => {
      const trimmed = key.trim();
      return Object.prototype.hasOwnProperty.call(params, trimmed) ? params[trimmed] : "";
    });
  }

  async function loadLocale(language) {
    if (locales[language]) {
      return locales[language];
    }

    try {
      const response = await fetch(localeSources[language], { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Locale request failed");
      }

      locales[language] = await response.json();
      return locales[language];
    } catch (error) {
      locales[language] = fallbackLocales[language] || fallbackLocales.en;
      return locales[language];
    }
  }

  async function init(initialLanguage) {
    await Promise.all([loadLocale("en"), loadLocale("pt-BR")]);
    const browserLanguage = navigator.language && navigator.language.toLowerCase().startsWith("pt") ? "pt-BR" : "en";
    currentLanguage = locales[initialLanguage] ? initialLanguage : initialLanguage === "pt" ? "pt-BR" : browserLanguage;
    return currentLanguage;
  }

  function getLanguage() {
    return currentLanguage;
  }

  function setLanguage(language) {
    currentLanguage = locales[language] ? language : "en";
    return currentLanguage;
  }

  function t(key, params) {
    const dictionary = locales[currentLanguage] || locales.en || fallbackLocales.en;
    const fallback = locales.en || fallbackLocales.en;
    const value = dictionary[key] || fallback[key] || key;
    if (params) {
      return interpolate(value, params);
    }
    return value;
  }

  function applyTranslations(root) {
    const scope = root || document;
    document.documentElement.lang = currentLanguage;
    document.title = t("pageTitle");
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", t("metaDescription"));
    }

    scope.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = t(element.getAttribute("data-i18n"));
      if (element.getAttribute("data-i18n-html") === "true") {
        element.innerHTML = value;
      } else {
        element.textContent = value;
      }
    });

    scope.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.setAttribute("placeholder", t(element.getAttribute("data-i18n-placeholder")));
    });

    scope.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", t(element.getAttribute("data-i18n-aria-label")));
    });

    scope.querySelectorAll("[data-i18n-title]").forEach((element) => {
      element.setAttribute("title", t(element.getAttribute("data-i18n-title")));
    });
  }

  Chromatic.i18n = {
    init,
    t,
    setLanguage,
    getLanguage,
    applyTranslations
  };
})();
