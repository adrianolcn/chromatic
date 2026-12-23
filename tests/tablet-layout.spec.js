const { test, expect } = require("@playwright/test");

for (const width of [768, 900, 1024, 1100]) {
  test(`keeps the base color controls inside the panel at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator(".swatch")).toHaveCount(5);

    const panel = await page.locator(".control-grid").boundingBox();
    const button = await page.locator("#btn-random-base").boundingBox();

    expect(button.x + button.width).toBeLessThanOrEqual(panel.x + panel.width + 1);
  });
}
