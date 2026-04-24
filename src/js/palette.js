(function () {
  const Chromatic = (window.Chromatic = window.Chromatic || {});

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function normalizeHex(hex) {
    if (!hex) {
      return "#000000";
    }

    const value = String(hex).trim().replace("#", "");
    if (value.length === 3) {
      return "#" + value.split("").map((char) => char + char).join("").toUpperCase();
    }

    return "#" + value.padEnd(6, "0").slice(0, 6).toUpperCase();
  }

  function hexToRgb(hex) {
    const value = normalizeHex(hex);
    return {
      r: parseInt(value.slice(1, 3), 16),
      g: parseInt(value.slice(3, 5), 16),
      b: parseInt(value.slice(5, 7), 16)
    };
  }

  function hexToHsl(hex) {
    const { r, g, b } = hexToRgb(hex);
    const red = r / 255;
    const green = g / 255;
    const blue = b / 255;
    const max = Math.max(red, green, blue);
    const min = Math.min(red, green, blue);
    const lightness = (max + min) / 2;

    if (max === min) {
      return [0, 0, lightness * 100];
    }

    const delta = max - min;
    const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    let hue = 0;

    switch (max) {
      case red:
        hue = (green - blue) / delta + (green < blue ? 6 : 0);
        break;
      case green:
        hue = (blue - red) / delta + 2;
        break;
      default:
        hue = (red - green) / delta + 4;
        break;
    }

    return [(hue / 6) * 360, saturation * 100, lightness * 100];
  }

  function hslToHex(hue, saturation, lightness) {
    const h = ((hue % 360) + 360) % 360;
    const s = clamp(saturation, 0, 100) / 100;
    const l = clamp(lightness, 0, 100) / 100;
    const chroma = (1 - Math.abs(2 * l - 1)) * s;
    const x = chroma * (1 - Math.abs((h / 60) % 2 - 1));
    const match = l - chroma / 2;
    let red = 0;
    let green = 0;
    let blue = 0;

    if (h < 60) {
      red = chroma;
      green = x;
    } else if (h < 120) {
      red = x;
      green = chroma;
    } else if (h < 180) {
      green = chroma;
      blue = x;
    } else if (h < 240) {
      green = x;
      blue = chroma;
    } else if (h < 300) {
      red = x;
      blue = chroma;
    } else {
      red = chroma;
      blue = x;
    }

    const toHex = (value) => Math.round((value + match) * 255).toString(16).padStart(2, "0");
    return ("#" + toHex(red) + toHex(green) + toHex(blue)).toUpperCase();
  }

  function guessName(hex) {
    const [hue, saturation, lightness] = hexToHsl(hex);
    if (saturation < 8) {
      if (lightness < 20) return "Ebony";
      if (lightness < 45) return "Graphite";
      if (lightness < 70) return "Silver";
      return "Ivory";
    }

    if (lightness < 12) return "Obsidian";
    if (lightness > 88) return "Alabaster";

    const names = [
      [0, "Crimson"],
      [20, "Vermilion"],
      [35, "Amber"],
      [55, "Gold"],
      [65, "Olive"],
      [80, "Chartreuse"],
      [100, "Emerald"],
      [150, "Teal"],
      [180, "Cyan"],
      [210, "Cerulean"],
      [240, "Cobalt"],
      [270, "Violet"],
      [290, "Mauve"],
      [320, "Fuchsia"],
      [340, "Rose"],
      [360, "Crimson"]
    ];

    for (let index = 0; index < names.length - 1; index += 1) {
      if (hue >= names[index][0] && hue < names[index + 1][0]) {
        return names[index][1];
      }
    }

    return "Hue";
  }

  function distribute(anchors, total) {
    const result = [...anchors];

    while (result.length < total) {
      const anchor = anchors[Math.floor(Math.random() * anchors.length)];
      result.push(anchor + (Math.random() * 30 - 15));
    }

    return result.sort((left, right) => left - right);
  }

  function generatePalette(baseHex, mode, count) {
    const [hue, saturation, lightness] = hexToHsl(baseHex);
    let hues = [];

    switch (mode) {
      case "analogous":
        hues = Array.from({ length: count }, (_, index) => hue - 30 + (60 / Math.max(count - 1, 1)) * index);
        break;
      case "complementary":
        hues = distribute([hue, hue + 180], count);
        break;
      case "triadic":
        hues = distribute([hue, hue + 120, hue + 240], count);
        break;
      case "split":
        hues = distribute([hue, hue + 150, hue + 210], count);
        break;
      case "tetradic":
        hues = distribute([hue, hue + 90, hue + 180, hue + 270], count);
        break;
      case "monochromatic":
        return Array.from({ length: count }, (_, index) => {
          const step = 60 / (count + 1);
          return hslToHex(hue, Math.max(10, saturation - 10 + index * 5), 18 + step * (index + 1));
        });
      case "random":
      default:
        return Array.from({ length: count }, () => hslToHex(Math.random() * 360, 40 + Math.random() * 50, 28 + Math.random() * 48));
    }

    return hues.slice(0, count).map((currentHue, index) => {
      const ratio = count === 1 ? 0 : index / (count - 1);
      const variation = ratio * 22 - 11;
      return hslToHex(
        currentHue,
        Math.max(18, saturation + variation),
        Math.max(18, Math.min(82, lightness + variation))
      );
    });
  }

  function mergeLockedColors(previousColors, generatedColors, locks) {
    return generatedColors.map((color, index) => (locks[index] && previousColors[index] ? normalizeHex(previousColors[index]) : color));
  }

  function normalizeLocks(locks, count) {
    return Array.from({ length: count }, (_, index) => Boolean(locks[index]));
  }

  function randomHex() {
    return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0").toUpperCase();
  }

  function sortByLightness(colors) {
    return [...colors].sort((left, right) => hexToHsl(left)[2] - hexToHsl(right)[2]);
  }

  Chromatic.palette = {
    clamp,
    normalizeHex,
    hexToRgb,
    hexToHsl,
    hslToHex,
    guessName,
    generatePalette,
    mergeLockedColors,
    normalizeLocks,
    randomHex,
    sortByLightness
  };
})();
