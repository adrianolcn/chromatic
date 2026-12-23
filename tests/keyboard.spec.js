const { test, expect } = require("@playwright/test");

test.describe("Keyboard", () => {
  test("Space activates the focused button instead of generating", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".swatch")).toHaveCount(5);

    await page.locator("#btn-save").focus();
    await page.keyboard.press("Space");

    await expect(page.locator(".saved-card")).toHaveCount(1);
  });

  test("Space on a saved card loads it without generating over it", async ({ page }) => {
    await page.goto("/");
    await page.locator("#mode-select").selectOption("random");
    const saved = await page.locator(".swatch-hex").allTextContents();
    await page.locator("#btn-save").click();
    await page.locator("#btn-generate").click();
    await expect(page.locator(".swatch-hex")).not.toHaveText(saved);

    await page.locator(".saved-card").focus();
    await page.keyboard.press("Space");

    await expect(page.locator("#toast")).toContainText("Palette loaded");
    await expect(page.locator(".swatch-hex")).toHaveText(saved);
  });

  test("Space still generates when nothing is focused", async ({ page }) => {
    await page.goto("/");
    await page.locator("#mode-select").selectOption("random");
    const before = await page.locator(".swatch-hex").allTextContents();

    await page.locator("#mode-select").blur();
    await page.keyboard.press("Space");

    await expect(page.locator(".swatch-hex")).not.toHaveText(before);
  });
});
