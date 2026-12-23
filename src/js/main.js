(function () {
  const Chromatic = (window.Chromatic = window.Chromatic || {});

  window.addEventListener("DOMContentLoaded", async () => {
    const paletteApi = Chromatic.palette;
    const storage = Chromatic.storage;
    const clipboard = Chromatic.clipboard;
    const accessibility = Chromatic.accessibility;
    const exporter = Chromatic.exporter;
    const i18n = Chromatic.i18n;

    const elements = {
      body: document.body,
      modeSelect: document.getElementById("mode-select"),
      countSelect: document.getElementById("count-select"),
      baseColor: document.getElementById("base-color"),
      paletteName: document.getElementById("palette-name"),
      exportFormat: document.getElementById("export-format"),
      btnGenerate: document.getElementById("btn-generate"),
      btnSave: document.getElementById("btn-save"),
      btnExport: document.getElementById("btn-export"),
      btnDownload: document.getElementById("btn-download"),
      btnRandomBase: document.getElementById("btn-random-base"),
      paletteMeta: document.getElementById("palette-meta"),
      visionSelect: document.getElementById("vision-select"),
      paletteStrip: document.getElementById("palette-strip"),
      colorRow: document.getElementById("color-row"),
      contrastGrid: document.getElementById("contrast-grid"),
      usagePreview: document.getElementById("usage-preview"),
      savedGrid: document.getElementById("saved-grid"),
      savedCount: document.getElementById("saved-count"),
      savedSearch: document.getElementById("saved-search"),
      toast: document.getElementById("toast"),
      languageButtons: Array.from(document.querySelectorAll(".lang-btn")),
      previewTextNodes: Array.from(document.querySelectorAll("[data-preview-key]"))
    };

    await i18n.init(storage.loadLanguage());

    const state = {
      mode: elements.modeSelect.value,
      count: Number(elements.countSelect.value),
      baseColor: paletteApi.normalizeHex(elements.baseColor.value),
      colors: [],
      locks: Array.from({ length: Number(elements.countSelect.value) }, () => false),
      exportFormat: storage.loadExportFormat(),
      paletteName: "",
      savedPalettes: storage.loadPalettes(),
      searchQuery: "",
      activePaletteId: null
    };

    elements.exportFormat.value = state.exportFormat;

    bindEvents();
    syncStaticTranslations();
    generatePalette({ preserveLocks: false, announce: false });
    renderSavedPalettes();
    renderPreviewTexts();

    function bindEvents() {
      elements.modeSelect.addEventListener("change", () => {
        state.mode = elements.modeSelect.value;
        generatePalette({ preserveLocks: true, announce: false });
      });

      elements.countSelect.addEventListener("change", () => {
        state.count = Number(elements.countSelect.value);
        state.locks = paletteApi.normalizeLocks(state.locks, state.count);
        generatePalette({ preserveLocks: true, announce: false });
      });

      elements.baseColor.addEventListener("input", () => {
        state.baseColor = paletteApi.normalizeHex(elements.baseColor.value);
        generatePalette({ preserveLocks: true, announce: false });
      });

      elements.visionSelect.addEventListener("change", () => {
        const vision = elements.visionSelect.value;
        elements.body.style.setProperty("--vision-filter", vision ? 'url("#vision-' + vision + '")' : "none");
      });

      elements.paletteName.addEventListener("input", () => {
        state.paletteName = elements.paletteName.value;
      });

      elements.exportFormat.addEventListener("change", () => {
        state.exportFormat = elements.exportFormat.value;
        storage.saveExportFormat(state.exportFormat);
      });

      elements.savedSearch.addEventListener("input", () => {
        state.searchQuery = elements.savedSearch.value.trim().toLowerCase();
        renderSavedPalettes();
      });

      elements.btnGenerate.addEventListener("click", () => {
        generatePalette({ preserveLocks: true, announce: false });
      });

      elements.btnSave.addEventListener("click", saveCurrentPalette);
      elements.btnExport.addEventListener("click", exportCurrentPalette);
      elements.btnDownload.addEventListener("click", downloadCurrentPalette);

      elements.btnRandomBase.addEventListener("click", () => {
        state.baseColor = paletteApi.randomHex();
        elements.baseColor.value = state.baseColor;
        generatePalette({ preserveLocks: true, announce: false });
      });

      elements.languageButtons.forEach((button) => {
        button.addEventListener("click", () => {
          switchLanguage(button.dataset.lang, true);
        });
      });

      window.addEventListener("keydown", (event) => {
        const tagName = document.activeElement ? document.activeElement.tagName : "";
        if (["INPUT", "SELECT", "TEXTAREA"].includes(tagName)) {
          return;
        }

        // Space already activates a focused button or saved palette card. The
        // event target is checked because loading a card re-renders the list
        // and drops the focus before this listener runs.
        const activatesFocusedElement = event.target instanceof Element
          && event.target.closest("button, a, .saved-card");

        if (event.code === "Space" && !activatesFocusedElement) {
          event.preventDefault();
          generatePalette({ preserveLocks: true, announce: false });
        }

        if (event.key === "s" || event.key === "S") {
          event.preventDefault();
          saveCurrentPalette();
        }
      });
    }

    function translateColorName(name) {
      const names = {
        en: {
          Ebony: "Ebony",
          Graphite: "Graphite",
          Silver: "Silver",
          Ivory: "Ivory",
          Obsidian: "Obsidian",
          Alabaster: "Alabaster",
          Crimson: "Crimson",
          Vermilion: "Vermilion",
          Amber: "Amber",
          Gold: "Gold",
          Olive: "Olive",
          Chartreuse: "Chartreuse",
          Emerald: "Emerald",
          Teal: "Teal",
          Cyan: "Cyan",
          Cerulean: "Cerulean",
          Cobalt: "Cobalt",
          Violet: "Violet",
          Mauve: "Mauve",
          Fuchsia: "Fuchsia",
          Rose: "Rose",
          Hue: "Hue"
        },
        "pt-BR": {
          Ebony: "Ébano",
          Graphite: "Grafite",
          Silver: "Prata",
          Ivory: "Marfim",
          Obsidian: "Obsidiana",
          Alabaster: "Alabastro",
          Crimson: "Carmesim",
          Vermilion: "Vermelhão",
          Amber: "Âmbar",
          Gold: "Dourado",
          Olive: "Oliva",
          Chartreuse: "Chartreuse",
          Emerald: "Esmeralda",
          Teal: "Verde-azulado",
          Cyan: "Ciano",
          Cerulean: "Cerúleo",
          Cobalt: "Cobalto",
          Violet: "Violeta",
          Mauve: "Malva",
          Fuchsia: "Fúcsia",
          Rose: "Rosa",
          Hue: "Matiz"
        }
      };

      const language = i18n.getLanguage();
      const dictionary = names[language] || names.en;
      return dictionary[name] || name;
    }

    function syncStaticTranslations() {
      i18n.applyTranslations(document);
      syncSelectOptions();
      syncLanguageButtons();
      renderPreviewTexts();
      updatePaletteMeta();
      renderPaletteStrip();
      renderColorRow();
      renderContrast();
      renderUsagePreview();
      renderSavedPalettes();
    }

    function syncSelectOptions() {
      const modeKeys = ["modeAnalogous", "modeComplementary", "modeTriadic", "modeSplit", "modeTetradic", "modeMonochromatic", "modeRandom"];
      Array.from(elements.modeSelect.options).forEach((option, index) => {
        option.textContent = i18n.t(modeKeys[index]);
      });

      const exportKeys = ["exportFormatCss", "exportFormatScss", "exportFormatJson", "exportFormatTailwind", "exportFormatSemantic"];
      Array.from(elements.exportFormat.options).forEach((option, index) => {
        option.textContent = i18n.t(exportKeys[index]);
      });
    }

    function syncLanguageButtons() {
      elements.languageButtons.forEach((button) => {
        const active = button.dataset.lang === i18n.getLanguage();
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    function switchLanguage(language, announce) {
      i18n.setLanguage(language);
      storage.saveLanguage(language);
      syncStaticTranslations();
      if (announce) {
        const label = language === "pt-BR" ? i18n.t("langNamePortuguese") : i18n.t("langNameEnglish");
        showToast(i18n.t("languageChanged", { language: label }));
      }
    }

    function getModeLabel(mode) {
      const mapping = {
        analogous: "modeAnalogous",
        complementary: "modeComplementary",
        triadic: "modeTriadic",
        split: "modeSplit",
        tetradic: "modeTetradic",
        monochromatic: "modeMonochromatic",
        random: "modeRandom"
      };

      return i18n.t(mapping[mode] || "modeRandom");
    }

    function getExportFormatLabel(format) {
      const mapping = {
        css: "exportFormatCss",
        scss: "exportFormatScss",
        json: "exportFormatJson",
        tailwind: "exportFormatTailwind",
        semantic: "exportFormatSemantic"
      };

      return i18n.t(mapping[format] || "exportFormatCss");
    }

    function updatePaletteMeta() {
      if (!state.colors.length) {
        elements.paletteMeta.textContent = "";
        return;
      }

      elements.paletteMeta.textContent = i18n.t("paletteMetaPattern", {
        mode: getModeLabel(state.mode),
        count: state.colors.length,
        base: state.baseColor
      });
    }

    function animatePalette() {
      elements.paletteStrip.classList.remove("generating");
      void elements.paletteStrip.offsetWidth;
      elements.paletteStrip.classList.add("generating");
      window.setTimeout(() => {
        elements.paletteStrip.classList.remove("generating");
      }, 520);
    }

    function generatePalette(options) {
      const settings = Object.assign({ preserveLocks: true, announce: false }, options);
      elements.body.setAttribute("data-busy", "true");
      const generated = paletteApi.generatePalette(state.baseColor, state.mode, state.count);
      state.colors = settings.preserveLocks ? paletteApi.mergeLockedColors(state.colors, generated, state.locks) : generated;
      state.colors = state.colors.map(paletteApi.normalizeHex);
      state.locks = paletteApi.normalizeLocks(state.locks, state.count);
      updatePaletteMeta();
      renderPaletteStrip();
      renderColorRow();
      renderContrast();
      renderUsagePreview();
      renderSavedPalettes();
      animatePalette();
      window.setTimeout(() => elements.body.removeAttribute("data-busy"), 100);

      if (settings.announce) {
        showToast(i18n.t("generateButton"));
      }
    }

    async function copyValue(value) {
      const copied = await clipboard.copyText(value);
      showToast(copied ? i18n.t("copyValue", { value }) : i18n.t("copyFailed"));
    }

    function renderPaletteStrip() {
      elements.paletteStrip.innerHTML = "";

      state.colors.forEach((color, index) => {
        const article = document.createElement("article");
        article.className = "swatch";
        article.style.background = color;
        article.style.animationDelay = index * 35 + "ms";

        const toolbar = document.createElement("div");
        toolbar.className = "swatch-toolbar";

        const actions = document.createElement("div");
        actions.className = "swatch-tools";

        const lockButton = document.createElement("button");
        lockButton.type = "button";
        lockButton.className = "swatch-action" + (state.locks[index] ? " is-active" : "");
        lockButton.textContent = state.locks[index] ? i18n.t("unlockAction") : i18n.t("lockAction");
        lockButton.setAttribute("aria-label", state.locks[index] ? i18n.t("unlockAction") : i18n.t("lockAction"));
        lockButton.addEventListener("click", (event) => {
          event.stopPropagation();
          state.locks[index] = !state.locks[index];
          renderPaletteStrip();
          renderContrast();
        });

        const editInput = document.createElement("input");
        editInput.type = "color";
        editInput.value = color;
        editInput.setAttribute("aria-label", i18n.t("editAction"));
        editInput.addEventListener("input", (event) => {
          state.colors[index] = paletteApi.normalizeHex(event.target.value);
          if (index === 0) {
            state.baseColor = state.colors[index];
            elements.baseColor.value = state.baseColor;
          }
          // Rebuilding the strip here would remove this input and close the
          // browser's color picker mid-drag, so only this swatch is refreshed.
          article.style.background = state.colors[index];
          article.querySelector(".swatch-hex").textContent = state.colors[index];
          updatePaletteMeta();
          renderColorRow();
          renderContrast();
          renderUsagePreview();
        });
        editInput.addEventListener("change", renderPaletteStrip);

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "swatch-action";
        editButton.textContent = i18n.t("editAction");
        editButton.setAttribute("aria-label", i18n.t("editAction"));
        editButton.addEventListener("click", (event) => {
          event.stopPropagation();
          editInput.click();
        });

        actions.appendChild(lockButton);
        actions.appendChild(editButton);
        actions.appendChild(editInput);
        toolbar.appendChild(actions);

        const copyButton = document.createElement("button");
        copyButton.type = "button";
        copyButton.className = "swatch-copy";
        copyButton.setAttribute("aria-label", i18n.t("copyValue", { value: color }));
        copyButton.addEventListener("click", () => {
          copyValue(color);
        });

        const info = document.createElement("div");
        info.className = "swatch-info";
        const analysis = accessibility.analyzeColor(color);
        const suggestedText = analysis.suggestedText === "#FFFFFF" ? i18n.t("bestTextWhite") : i18n.t("bestTextBlack");

        info.innerHTML =
          '<div class="swatch-hex">' + color + "</div>" +
          '<div class="swatch-name">' + translateColorName(paletteApi.guessName(color)) + "</div>" +
          '<div class="swatch-note">' + i18n.t("swatchHintPattern", {
            state: state.locks[index] ? i18n.t("swatchLocked") : i18n.t("swatchUnlocked"),
            text: suggestedText
          }) + "</div>";

        article.appendChild(toolbar);
        article.appendChild(copyButton);
        article.appendChild(info);
        elements.paletteStrip.appendChild(article);
      });
    }

    function renderColorRow() {
      elements.colorRow.innerHTML = "";

        state.colors.forEach((color) => {
          const pill = document.createElement("button");
          pill.type = "button";
          pill.className = "color-pill";
          pill.setAttribute("aria-label", i18n.t("copyAction") + " " + color);
          pill.innerHTML =
            '<span class="pill-swatch" style="background:' + color + '"></span>' +
            '<span class="pill-main">' +
            '<span class="pill-hex">' + color + "</span>" +
            '<span class="pill-name">' + translateColorName(paletteApi.guessName(color)) + "</span>" +
            "</span>";

          pill.addEventListener("click", () => copyValue(color));
          elements.colorRow.appendChild(pill);
        });
    }

    function renderContrast() {
      elements.contrastGrid.innerHTML = "";
      const analysis = accessibility.analyzePalette(state.colors);

      analysis.forEach((entry) => {
        const card = document.createElement("article");
        card.className = "contrast-card";

        const suggested = entry.suggestedText === "#FFFFFF" ? i18n.t("bestTextWhite") : i18n.t("bestTextBlack");

        card.innerHTML =
          '<div class="contrast-card-header">' +
          '<span class="contrast-chip" style="background:' + entry.color + '"></span>' +
          '<strong>' + entry.color + "</strong>" +
          "</div>" +
          '<div class="contrast-metrics">' +
          '<div class="metric">' +
          '<span class="metric-label">' + i18n.t("textWhiteLabel") + "</span>" +
          '<span class="metric-value">' + entry.whiteContrast.toFixed(2) + "</span>" +
          '<span class="metric-status ' + (entry.whitePasses ? "pass" : "fail") + '">' + (entry.whitePasses ? i18n.t("aaPass") : i18n.t("aaFail")) + "</span>" +
          "</div>" +
          '<div class="metric">' +
          '<span class="metric-label">' + i18n.t("textBlackLabel") + "</span>" +
          '<span class="metric-value">' + entry.blackContrast.toFixed(2) + "</span>" +
          '<span class="metric-status ' + (entry.blackPasses ? "pass" : "fail") + '">' + (entry.blackPasses ? i18n.t("aaPass") : i18n.t("aaFail")) + "</span>" +
          "</div>" +
          "</div>" +
          '<p class="contrast-summary"><strong>' + i18n.t("suggestedTextLabel") + ":</strong> " + suggested + "</p>";

        elements.contrastGrid.appendChild(card);
      });
    }

    function renderPreviewTexts() {
      const mapping = {
        badge: "previewBadge",
        headline: "previewHeadline",
        body: "previewBody",
        primaryButton: "previewPrimaryButton",
        secondaryButton: "previewSecondaryButton",
        cardLabel: "previewCardLabel",
        cardTitle: "previewCardTitle",
        cardBody: "previewCardBody",
        highlightTitle: "previewHighlightTitle",
        highlightBody: "previewHighlightBody"
      };

      elements.previewTextNodes.forEach((node) => {
        node.textContent = i18n.t(mapping[node.dataset.previewKey]);
      });
    }

    function renderUsagePreview() {
      const semantic = exporter.buildSemanticTokens(state.colors);
      const backgroundText = accessibility.preferredTextColor(semantic.background, "#111111", "#FFFFFF");
      const surfaceText = accessibility.preferredTextColor(semantic.surface, "#111111", "#FFFFFF");

      elements.usagePreview.style.setProperty("--preview-primary", semantic.primary);
      elements.usagePreview.style.setProperty("--preview-secondary", semantic.secondary);
      elements.usagePreview.style.setProperty("--preview-accent", semantic.accent);
      elements.usagePreview.style.setProperty("--preview-background", semantic.background);
      elements.usagePreview.style.setProperty("--preview-surface", semantic.surface);
      elements.usagePreview.style.setProperty("--preview-text", backgroundText);
      elements.usagePreview.style.setProperty("--preview-surface-text", surfaceText);
      elements.usagePreview.style.setProperty(
        "--preview-primary-text",
        accessibility.preferredTextColor(semantic.primary, "#111111", "#FFFFFF")
      );
    }

    function buildAutomaticName() {
      const nextNumber = state.savedPalettes.length + 1;
      return i18n.t("paletteAutoPrefix") + " " + String(nextNumber).padStart(2, "0");
    }

    function getFilteredPalettes() {
      if (!state.searchQuery) {
        return state.savedPalettes;
      }

      return state.savedPalettes.filter((palette) => palette.name.toLowerCase().includes(state.searchQuery));
    }

    function formatDate(dateValue) {
      return new Intl.DateTimeFormat(i18n.getLanguage(), {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }).format(new Date(dateValue));
    }

    function renderSavedPalettes() {
      const filtered = getFilteredPalettes();
      const paletteLabel = state.savedPalettes.length === 1 ? i18n.t("paletteWord") : i18n.t("palettesWord");
      elements.savedCount.textContent = state.savedPalettes.length + " " + paletteLabel;
      elements.savedGrid.innerHTML = "";

      if (!state.savedPalettes.length) {
        renderEmptyState(i18n.t("noPalettes"));
        return;
      }

      if (!filtered.length) {
        renderEmptyState(i18n.t("noSearchResults"));
        return;
      }

      filtered.forEach((paletteRecord) => {
        const card = document.createElement("article");
        card.className = "saved-card" + (paletteRecord.id === state.activePaletteId ? " is-active" : "");
        card.tabIndex = 0;
        card.setAttribute("aria-label", i18n.t("loadAction") + " " + paletteRecord.name);
        card.addEventListener("click", () => loadPalette(paletteRecord));
        card.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            loadPalette(paletteRecord);
          }
        });

        const swatches = document.createElement("div");
        swatches.className = "saved-swatches";
        swatches.innerHTML = paletteRecord.colors.map((color) => '<div style="background:' + color + '"></div>').join("");

        const meta = document.createElement("div");
        meta.className = "saved-meta";

        const title = document.createElement("div");
        const subtitle = i18n.t("savedSubtitlePattern", {
          mode: getModeLabel(paletteRecord.mode),
          count: paletteRecord.colors.length
        });
        const updated = i18n.t("savedTimestampPattern", {
          label: i18n.t("updatedLabel"),
          date: formatDate(paletteRecord.updatedAt)
        });

        const heading = document.createElement("h3");
        heading.className = "saved-name";
        heading.textContent = paletteRecord.name;

        const subtitleElement = document.createElement("p");
        subtitleElement.className = "saved-subtitle";
        subtitleElement.textContent = subtitle;

        const timeElement = document.createElement("time");
        timeElement.textContent = updated;

        title.appendChild(heading);
        title.appendChild(subtitleElement);
        title.appendChild(timeElement);

        const actions = document.createElement("div");
        actions.className = "saved-actions";

        const loadButton = createCardButton(i18n.t("loadAction"), () => loadPalette(paletteRecord));
        const renameButton = createCardButton(i18n.t("renameAction"), () => renamePalette(paletteRecord.id));
        const duplicateButton = createCardButton(i18n.t("duplicateAction"), () => duplicatePalette(paletteRecord.id));
        const exportButton = createCardButton(i18n.t("exportAction"), () => exportSavedPalette(paletteRecord));
        const deleteButton = createCardButton(i18n.t("deleteAction"), () => deletePalette(paletteRecord.id), " del");

        actions.appendChild(loadButton);
        actions.appendChild(renameButton);
        actions.appendChild(duplicateButton);
        actions.appendChild(exportButton);
        actions.appendChild(deleteButton);

        meta.appendChild(title);
        meta.appendChild(actions);
        card.appendChild(swatches);
        card.appendChild(meta);
        elements.savedGrid.appendChild(card);
      });
    }

    function createCardButton(label, handler, extraClass) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "icon-btn" + (extraClass || "");
      button.textContent = label;
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        handler();
      });
      return button;
    }

    function renderEmptyState(message) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = message;
      elements.savedGrid.appendChild(empty);
    }

    function saveCurrentPalette() {
      if (!state.colors.length) {
        showToast(i18n.t("generateFirst"));
        return;
      }

      const name = elements.paletteName.value.trim() || buildAutomaticName();
      const record = storage.createPaletteRecord({
        name,
        colors: state.colors,
        base: state.baseColor,
        mode: state.mode,
        count: state.count,
        locks: state.locks
      });

      state.savedPalettes.unshift(record);
      const stored = storage.savePalettes(state.savedPalettes);
      state.activePaletteId = record.id;
      state.paletteName = "";
      elements.paletteName.value = "";
      renderSavedPalettes();
      showToast(i18n.t(stored ? "paletteSaved" : "storageUnavailable"));
    }

    function loadPalette(record) {
      state.activePaletteId = record.id;
      state.mode = record.mode;
      state.count = record.count;
      state.baseColor = paletteApi.normalizeHex(record.base);
      state.colors = record.colors.map(paletteApi.normalizeHex);
      state.locks = paletteApi.normalizeLocks(record.locks, record.count);
      state.paletteName = record.name;

      elements.modeSelect.value = state.mode;
      elements.countSelect.value = String(state.count);
      elements.baseColor.value = state.baseColor;
      elements.paletteName.value = record.name;

      updatePaletteMeta();
      renderPaletteStrip();
      renderColorRow();
      renderContrast();
      renderUsagePreview();
      renderSavedPalettes();
      showToast(i18n.t("paletteLoaded"));
    }

    function renamePalette(id) {
      const paletteRecord = state.savedPalettes.find((item) => item.id === id);
      if (!paletteRecord) {
        return;
      }

      const nextName = window.prompt(i18n.t("renamePrompt"), paletteRecord.name);
      if (nextName === null) {
        return;
      }

      paletteRecord.name = nextName.trim() || paletteRecord.name;
      paletteRecord.updatedAt = new Date().toISOString();
      storage.savePalettes(state.savedPalettes);
      renderSavedPalettes();
      showToast(i18n.t("paletteRenamed"));
    }

    function duplicatePalette(id) {
      const paletteRecord = state.savedPalettes.find((item) => item.id === id);
      if (!paletteRecord) {
        return;
      }

      const duplicate = storage.duplicatePaletteRecord(
        paletteRecord,
        paletteRecord.name + " " + i18n.t("duplicateSuffix")
      );

      state.savedPalettes.unshift(duplicate);
      storage.savePalettes(state.savedPalettes);
      renderSavedPalettes();
      showToast(i18n.t("paletteDuplicated"));
    }

    function deletePalette(id) {
      state.savedPalettes = state.savedPalettes.filter((item) => item.id !== id);
      storage.savePalettes(state.savedPalettes);
      if (state.activePaletteId === id) {
        state.activePaletteId = null;
      }
      renderSavedPalettes();
      showToast(i18n.t("paletteDeleted"));
    }

    async function exportSavedPalette(record) {
      const output = exporter.formatExport(
        {
          colors: record.colors,
          mode: record.mode,
          baseColor: record.base,
          count: record.count,
          paletteName: record.name
        },
        state.exportFormat
      );

      const copied = await clipboard.copyText(output);
      showToast(copied ? i18n.t("exportCopied", { format: getExportFormatLabel(state.exportFormat) }) : i18n.t("copyFailed"));
    }

    function currentExportState() {
      return {
        colors: state.colors,
        mode: state.mode,
        baseColor: state.baseColor,
        count: state.count,
        paletteName: elements.paletteName.value.trim()
      };
    }

    async function exportCurrentPalette() {
      if (!state.colors.length) {
        showToast(i18n.t("nothingToExport"));
        return;
      }

      const output = exporter.formatExport(currentExportState(), state.exportFormat);
      const copied = await clipboard.copyText(output);
      showToast(copied ? i18n.t("exportCopied", { format: getExportFormatLabel(state.exportFormat) }) : i18n.t("copyFailed"));
    }

    function downloadCurrentPalette() {
      if (!state.colors.length) {
        showToast(i18n.t("nothingToExport"));
        return;
      }

      const file = exporter.downloadExport(currentExportState(), state.exportFormat);
      showToast(i18n.t("exportDownloaded", { file }));
    }

    function showToast(message) {
      elements.toast.textContent = message;
      elements.toast.classList.add("show");
      window.clearTimeout(showToast.timer);
      showToast.timer = window.setTimeout(() => {
        elements.toast.classList.remove("show");
      }, 2400);
    }
  });
})();
