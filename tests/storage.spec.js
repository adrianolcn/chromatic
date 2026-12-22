const { test, expect } = require("@playwright/test");

const KEY = "chromatic_palettes";

function seed(page, value) {
  return page.addInitScript(([key, raw]) => localStorage.setItem(key, raw), [KEY, value]);
}

test.describe("Saved data", () => {
  for (const raw of ["null", "{}", "not json", "[null, 3, {\"name\": \"no colors\"}]"]) {
    test(`starts with unusable saved data: ${raw}`, async ({ page }) => {
      await seed(page, raw);
      await page.goto("/");

      await expect(page.locator("#palette-strip .swatch")).toHaveCount(5);
      await expect(page.locator(".saved-card")).toHaveCount(0);
    });
  }

  test("keeps valid palettes next to unusable ones", async ({ page }) => {
    await seed(page, JSON.stringify([null, { id: "abc", name: "Kept", colors: ["#fff", "#000"], updatedAt: "yesterday" }]));
    await page.goto("/");

    await expect(page.locator(".saved-name")).toHaveText(["Kept"]);
  });

  test("warns when the browser refuses to store a palette", async ({ page }) => {
    await page.addInitScript(() => {
      Storage.prototype.getItem = () => { throw new DOMException("blocked", "SecurityError"); };
      Storage.prototype.setItem = () => { throw new DOMException("blocked", "SecurityError"); };
    });
    await page.goto("/");
    await expect(page.locator("#palette-strip .swatch")).toHaveCount(5);

    await page.locator("#btn-save").click();

    await expect(page.locator("#toast")).toContainText("this session only");
    await expect(page.locator(".saved-card")).toHaveCount(1);
  });
});
