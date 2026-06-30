import { expect, test } from "@playwright/test";

test("switches locale while preserving path, query, and hash", async ({ page }) => {
  await page.goto("/zh/capabilities?source=e2e#models");
  await page.getByTestId("desktop-language-switcher").getByRole("link", { name: "English" }).click();

  await expect(page).toHaveURL(/\/en\/capabilities\?source=e2e#models$/);
  await expect(page).toHaveTitle("Capabilities | Agent Flow");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("completes the full demo in English without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/demo");
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();

  await page.getByRole("button", { name: "Start parsing" }).click();
  await expect(page.getByText("3 knowledge chunks created")).toBeVisible();
  await page.getByRole("button", { name: "Retrieve answer" }).click();
  await expect(page.getByText("96% relevant")).toBeVisible();
  await page.getByRole("button", { name: "Continue to workflow demo" }).click();
  await page.getByRole("button", { name: "Apply recommended workflow" }).click();
  await page.getByRole("button", { name: "Run debug" }).click();
  await expect(page.getByText("Run succeeded")).toBeVisible();
  await page.getByRole("button", { name: "Publish as agent" }).click();
  await page.getByRole("button", { name: "Send sample question" }).click();
  await expect(page.getByText("Demo complete")).toBeVisible();
  await expect(page.getByText("Employee Travel Policy.pdf")).toHaveCount(2);

  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBe(false);
});

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1280, height: 720 }
]) {
  test(`keeps English marketing layouts stable at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const path of ["/en", "/en/capabilities", "/en/solutions", "/en/technology"]) {
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBe(false);
    }
  });
}
