(function () {
  const Chromatic = (window.Chromatic = window.Chromatic || {});

  function buildIndexedTokens(colors) {
    return colors.reduce((tokens, color, index) => {
      tokens["color-" + (index + 1)] = Chromatic.palette.normalizeHex(color);
      return tokens;
    }, {});
  }

  function buildSemanticTokens(colors) {
    const normalized = colors.map(Chromatic.palette.normalizeHex);
    const orderedByLightness = Chromatic.palette.sortByLightness(normalized);
    const background = orderedByLightness[orderedByLightness.length - 1] || "#FCF8F3";
    const surface = orderedByLightness[orderedByLightness.length - 2] || normalized[1] || background;
    const text = Chromatic.accessibility.preferredTextColor(background, "#111111", "#FFFFFF");

    return {
      primary: normalized[0] || "#C0392B",
      secondary: normalized[1] || normalized[0] || "#D96F64",
      accent: normalized[2] || normalized[1] || normalized[0] || "#F2C87C",
      background,
      surface,
      text
    };
  }

  function buildPayload(state) {
    const indexed = buildIndexedTokens(state.colors);
    const semantic = buildSemanticTokens(state.colors);
    return {
      meta: {
        name: state.paletteName || null,
        mode: state.mode,
        base: state.baseColor,
        count: state.count
      },
      colors: indexed,
      semantic
    };
  }

  function cssVariables(payload) {
    const indexedLines = Object.entries(payload.colors).map(([name, value]) => "  --" + name + ": " + value + ";");
    return ":root {\n" + indexedLines.join("\n") + "\n}";
  }

  function scssVariables(payload) {
    return Object.entries(payload.colors).map(([name, value]) => "$" + name + ": " + value + ";").join("\n");
  }

  function jsonTokens(payload) {
    return JSON.stringify(payload, null, 2);
  }

  function tailwindConfig(payload) {
    const paletteEntries = Object.entries(payload.colors)
      .map(([name, value]) => "        \"" + name.replace("color-", "") + "\": \"" + value + "\"")
      .join(",\n");

    const semanticEntries = Object.entries(payload.semantic)
      .map(([name, value]) => "        \"" + name + "\": \"" + value + "\"")
      .join(",\n");

    return [
      "export default {",
      "  theme: {",
      "    extend: {",
      "      colors: {",
      "        chromatic: {",
      paletteEntries,
      "        },",
      "        semantic: {",
      semanticEntries,
      "        }",
      "      }",
      "    }",
      "  }",
      "};"
    ].join("\n");
  }

  function semanticCss(payload) {
    return [
      ":root {",
      "  --color-primary: " + payload.semantic.primary + ";",
      "  --color-secondary: " + payload.semantic.secondary + ";",
      "  --color-accent: " + payload.semantic.accent + ";",
      "  --color-background: " + payload.semantic.background + ";",
      "  --color-surface: " + payload.semantic.surface + ";",
      "  --color-text: " + payload.semantic.text + ";",
      "}"
    ].join("\n");
  }

  function formatExport(state, format) {
    const payload = buildPayload(state);
    switch (format) {
      case "scss":
        return scssVariables(payload);
      case "json":
        return jsonTokens(payload);
      case "tailwind":
        return tailwindConfig(payload);
      case "semantic":
        return semanticCss(payload);
      case "css":
      default:
        return cssVariables(payload);
    }
  }

  Chromatic.exporter = {
    buildIndexedTokens,
    buildSemanticTokens,
    buildPayload,
    formatExport
  };
})();
