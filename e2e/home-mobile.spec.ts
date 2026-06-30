import { expect, test } from "@playwright/test";

test("keeps the mobile hero intact and previews the next section", async ({
  page
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/zh");

  const hero = page.locator(".home-hero");
  const keyContent = [
    page.locator(".hero-copy h1"),
    page.locator(".hero-lead"),
    page.locator(".hero-actions"),
    page.locator(".hero-facts"),
    page.locator(".hero-product-view")
  ];

  await expect(hero).toBeVisible();
  for (const element of keyContent) {
    await expect(element).toBeVisible();
  }

  const clipping = await page.evaluate(() => {
    const heroRect = document.querySelector(".home-hero")!.getBoundingClientRect();
    return [...document.querySelectorAll(
      ".hero-copy h1, .hero-lead, .hero-actions, .hero-facts, .hero-product-view"
    )].some((element) => {
      const rect = element.getBoundingClientRect();
      return rect.top < heroRect.top || rect.bottom > heroRect.bottom;
    });
  });

  expect(clipping).toBe(false);
  const cue = page.getByTestId("next-section-cue");
  await expect(cue).toBeInViewport();

  const verticalOrder = await page.evaluate(() => {
    const media = document.querySelector(".hero-product-view")!.getBoundingClientRect();
    const cue = document.querySelector(
      '[data-testid="next-section-cue"]'
    )!.getBoundingClientRect();
    return cue.top >= media.bottom;
  });

  expect(verticalOrder).toBe(true);
});
