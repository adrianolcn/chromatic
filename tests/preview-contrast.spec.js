const { test, expect } = require("@playwright/test");

// Every element with a solid background of its own in the applied preview.
const targets = [".preview-button-primary", ".preview-badge", ".preview-highlight span", ".preview-card-label", ".preview-card > p:not(.preview-card-label)"];

for (const base of ["#1b2a49", "#c0392b", "#f2e6a0"]) {
  test(`applied preview text stays readable for base ${base}`, async ({ page }) => {
    await page.goto("/");
    await page.locator("#mode-select").selectOption("monochromatic");
    await page.locator("#base-color").fill(base);

    const ratios = await page.evaluate((selectors) => {
      const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      const toHex = (color) => {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
        return a === 0 ? null : "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
      };
      return selectors.map((selector) => {
        const element = document.querySelector("#usage-preview " + selector);
        let holder = element;
        while (!toHex(getComputedStyle(holder).backgroundColor)) holder = holder.parentElement;
        return window.Chromatic.accessibility.contrastRatio(
          toHex(getComputedStyle(holder).backgroundColor),
          toHex(getComputedStyle(element).color)
        );
      });
    }, targets);

    // White or near-black always reaches at least 4.3:1 on any solid color.
    ratios.forEach((ratio, index) => expect(ratio, targets[index]).toBeGreaterThanOrEqual(4.3));
  });
}
