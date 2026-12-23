const { test, expect } = require("@playwright/test");

// Reads what is actually painted, since the filter does not change any style value.
async function paintedColor(page) {
  const image = (await page.locator(".pill-swatch").first().screenshot()).toString("base64");
  return page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(await (await fetch("data:image/png;base64," + data)).blob());
    const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext("2d");
    context.drawImage(bitmap, 0, 0);
    return [...context.getImageData(bitmap.width >> 1, bitmap.height >> 1, 1, 1).data].slice(0, 3);
  }, image);
}

test("simulates color blindness without changing the palette", async ({ page }) => {
  await page.goto("/");
  const hexes = await page.locator(".swatch-hex").allTextContents();
  const normal = await paintedColor(page);

  const seen = [normal.join()];
  for (const vision of ["protanopia", "deuteranopia", "tritanopia"]) {
    await page.locator("#vision-select").selectOption(vision);
    const color = (await paintedColor(page)).join();
    expect(seen).not.toContain(color);
    seen.push(color);
  }

  await expect(page.locator(".swatch-hex")).toHaveText(hexes);
  await page.locator("#vision-select").selectOption("");
  expect(await paintedColor(page)).toEqual(normal);
});
