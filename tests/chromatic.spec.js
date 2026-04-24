const { test, expect } = require("@playwright/test");

test.describe("CHROMATIC", () => {
  test("renders the generator and saves a named palette", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");

    await expect(page.getByRole("button", { name: "Generate Palette" })).toBeVisible();
    await expect(page.locator("#palette-strip .swatch")).toHaveCount(5);

    await page.locator("#palette-name").fill("Launch Brand");
    await page.getByRole("button", { name: "Save Palette" }).click();

    await expect(page.locator("#toast")).toContainText("Palette saved locally");
    await expect(page.locator("#saved-grid .saved-card")).toHaveCount(1);
    await expect(page.locator("#saved-grid .saved-name")).toContainText("Launch Brand");
  });

  test("switches language between Portuguese and English", async ({ page }) => {
    await page.goto("/");

    await page.locator("#lang-pt").click();
    await expect(page.getByRole("button", { name: "Gerar Paleta" })).toBeVisible();
    await expect(page.locator("#controls-title")).toHaveText("Ajuste a paleta");
    await expect(page.locator("#preview-title")).toHaveText("Espectro gerado");

    await page.locator("#lang-en").click();
    await expect(page.getByRole("button", { name: "Generate Palette" })).toBeVisible();
    await expect(page.locator("#controls-title")).toHaveText("Tune the palette");
    await expect(page.locator("#preview-title")).toHaveText("Generated spectrum");
  });

  test("keeps locked colors when generating a new palette", async ({ page }) => {
    await page.goto("/");

    const firstHex = await page.locator("#palette-strip .swatch").first().locator(".swatch-hex").textContent();
    await page.locator("#palette-strip .swatch").first().getByRole("button", { name: "Lock" }).click();
    await page.getByRole("button", { name: "Generate Palette" }).click();

    await expect(page.locator("#palette-strip .swatch").first().locator(".swatch-hex")).toHaveText(firstHex || "");
  });

  test("stays usable on a mobile viewport without horizontal overflow", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 }
    });
    const page = await context.newPage();

    await page.goto("/");

    const overflow = await page.evaluate(() => {
      const root = document.scrollingElement;
      return root ? root.scrollWidth - root.clientWidth : 0;
    });

    expect(overflow).toBeLessThanOrEqual(1);
    await expect(page.locator("#palette-strip .swatch")).toHaveCount(5);
    await expect(page.getByRole("button", { name: "Generate Palette" })).toBeVisible();
    await expect(page.locator(".language-switch")).toBeVisible();

    await context.close();
  });

  test("exports CSS variables to the clipboard", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");

    await page.locator("#export-format").selectOption("css");
    await page.getByRole("button", { name: "Export Tokens" }).click();

    await expect(page.locator("#toast")).toContainText("Copied CSS Variables to the clipboard");

    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText).toContain("--color-1:");
    expect(clipboardText).toContain(":root {");
  });
});
