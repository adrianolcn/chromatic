const { test, expect } = require("@playwright/test");

test("keeps the color picker input alive while dragging through colors", async ({ page }) => {
  await page.goto("/");
  const swatch = page.locator("#palette-strip .swatch").nth(1);
  const input = await swatch.locator('input[type="color"]').elementHandle();

  for (const color of ["#112233", "#445566"]) {
    await input.evaluate((element, value) => {
      element.value = value;
      element.dispatchEvent(new Event("input", { bubbles: true }));
    }, color);

    expect(await input.evaluate((element) => element.isConnected)).toBe(true);
    await expect(swatch.locator(".swatch-hex")).toHaveText(color.toUpperCase());
    await expect(page.locator(".pill-hex").nth(1)).toHaveText(color.toUpperCase());
  }

  await input.evaluate((element) => element.dispatchEvent(new Event("change", { bubbles: true })));
  await expect(swatch.locator(".swatch-hex")).toHaveText("#445566");
  await expect(swatch.locator(".swatch-copy")).toHaveAttribute("aria-label", /#445566/);
});
