const { readFile } = require("node:fs/promises");
const { test, expect } = require("@playwright/test");

async function download(page) {
  const event = page.waitForEvent("download");
  await page.locator("#btn-download").click();
  const file = await event;
  return { name: file.suggestedFilename(), text: await readFile(await file.path(), "utf8") };
}

test("downloads the tokens named after the palette", async ({ page }) => {
  await page.goto("/");
  await page.locator("#palette-name").fill("Verão & Praia 2");
  await page.locator("#export-format").selectOption("json");

  const file = await download(page);

  expect(file.name).toBe("verao-praia-2.json");
  const colors = Object.values(JSON.parse(file.text).colors);
  await expect(page.locator(".swatch-hex")).toHaveText(colors);
  await expect(page.locator("#toast")).toContainText("Downloaded verao-praia-2.json");
});

test("falls back to a default name and follows the chosen format", async ({ page }) => {
  await page.goto("/");

  for (const [format, name] of [
    ["css", "chromatic-palette.css"],
    ["scss", "chromatic-palette.scss"],
    ["tailwind", "chromatic-palette.tailwind.config.js"],
    ["semantic", "chromatic-palette.tokens.css"]
  ]) {
    await page.locator("#export-format").selectOption(format);
    expect((await download(page)).name).toBe(name);
  }
});
