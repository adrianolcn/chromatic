(function () {
  const Chromatic = (window.Chromatic = window.Chromatic || {});

  function channelToLinear(channel) {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
  }

  function relativeLuminance(hex) {
    const { r, g, b } = Chromatic.palette.hexToRgb(hex);
    return 0.2126 * channelToLinear(r) + 0.7152 * channelToLinear(g) + 0.0722 * channelToLinear(b);
  }

  function contrastRatio(background, foreground) {
    const luminanceOne = relativeLuminance(background);
    const luminanceTwo = relativeLuminance(foreground);
    const lighter = Math.max(luminanceOne, luminanceTwo);
    const darker = Math.min(luminanceOne, luminanceTwo);
    return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
  }

  function passesAA(ratio, isLargeText) {
    return ratio >= (isLargeText ? 3 : 4.5);
  }

  function preferredTextColor(background, darkText, lightText) {
    const dark = darkText || "#111111";
    const light = lightText || "#FFFFFF";
    const darkContrast = contrastRatio(background, dark);
    const lightContrast = contrastRatio(background, light);
    return lightContrast >= darkContrast ? light : dark;
  }

  function analyzeColor(color) {
    const white = "#FFFFFF";
    const black = "#111111";
    const whiteContrast = contrastRatio(color, white);
    const blackContrast = contrastRatio(color, black);
    return {
      color,
      whiteContrast,
      blackContrast,
      whitePasses: passesAA(whiteContrast, false),
      blackPasses: passesAA(blackContrast, false),
      suggestedText: preferredTextColor(color, black, white)
    };
  }

  function analyzePalette(colors) {
    return colors.map(analyzeColor);
  }

  Chromatic.accessibility = {
    relativeLuminance,
    contrastRatio,
    passesAA,
    preferredTextColor,
    analyzeColor,
    analyzePalette
  };
})();
