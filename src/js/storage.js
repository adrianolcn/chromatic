(function () {
  const Chromatic = (window.Chromatic = window.Chromatic || {});

  const STORAGE_KEYS = {
    palettes: "chromatic_palettes",
    language: "chromatic_language",
    exportFormat: "chromatic_export_format"
  };

  function safeParse(rawValue, fallback) {
    if (!rawValue) {
      return fallback;
    }

    try {
      return JSON.parse(rawValue);
    } catch (error) {
      return fallback;
    }
  }

  function normalizePaletteRecord(record, index) {
    const fallbackId = Date.now() + index;
    const now = new Date().toISOString();
    const colors = Array.isArray(record)
      ? record
      : Array.isArray(record && record.colors)
        ? record.colors
        : [];

    const name = record && typeof record.name === "string" && record.name.trim()
      ? record.name.trim()
      : "Palette " + String(index + 1).padStart(2, "0");

    return {
      id: record && record.id ? record.id : fallbackId,
      name,
      colors: colors.map((color) => Chromatic.palette.normalizeHex(color)),
      base: record && record.base ? Chromatic.palette.normalizeHex(record.base) : colors[0] ? Chromatic.palette.normalizeHex(colors[0]) : "#C0392B",
      mode: record && record.mode ? record.mode : "random",
      count: record && record.count ? Number(record.count) : colors.length || 5,
      locks: Chromatic.palette.normalizeLocks(record && record.locks ? record.locks : [], colors.length || 5),
      createdAt: record && record.createdAt ? record.createdAt : record && record.id ? new Date(record.id).toISOString() : now,
      updatedAt: record && record.updatedAt ? record.updatedAt : record && record.createdAt ? record.createdAt : now
    };
  }

  function loadPalettes() {
    const rawPalettes = safeParse(localStorage.getItem(STORAGE_KEYS.palettes), []);
    const normalized = rawPalettes.map(normalizePaletteRecord);
    savePalettes(normalized);
    return normalized;
  }

  function savePalettes(palettes) {
    localStorage.setItem(STORAGE_KEYS.palettes, JSON.stringify(palettes));
  }

  function loadLanguage() {
    return localStorage.getItem(STORAGE_KEYS.language);
  }

  function saveLanguage(language) {
    localStorage.setItem(STORAGE_KEYS.language, language);
  }

  function loadExportFormat() {
    return localStorage.getItem(STORAGE_KEYS.exportFormat) || "css";
  }

  function saveExportFormat(format) {
    localStorage.setItem(STORAGE_KEYS.exportFormat, format);
  }

  function createPaletteRecord(payload) {
    const timestamp = new Date().toISOString();
    return normalizePaletteRecord(
      {
        id: Date.now(),
        name: payload.name,
        colors: payload.colors,
        base: payload.base,
        mode: payload.mode,
        count: payload.count,
        locks: payload.locks,
        createdAt: timestamp,
        updatedAt: timestamp
      },
      0
    );
  }

  function duplicatePaletteRecord(record, name) {
    const timestamp = new Date().toISOString();
    return normalizePaletteRecord(
      {
        ...record,
        id: Date.now(),
        name,
        createdAt: timestamp,
        updatedAt: timestamp
      },
      0
    );
  }

  Chromatic.storage = {
    keys: STORAGE_KEYS,
    loadPalettes,
    savePalettes,
    loadLanguage,
    saveLanguage,
    loadExportFormat,
    saveExportFormat,
    normalizePaletteRecord,
    createPaletteRecord,
    duplicatePaletteRecord
  };
})();
