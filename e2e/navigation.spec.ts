import { expect, test } from "@playwright/test";

test("navigates through capabilities and documentation without broken links", async ({
  page
}) => {
  await page.goto("/zh");
  await page.getByRole("link", { name: "产品能力", exact: true }).click();

  await expect(page).toHaveURL(/\/zh\/capabilities$/);
  await expect(page).toHaveTitle("产品能力 | Agent Flow");
  await expect(page.locator("#main-content")).toBeFocused();

  const mediaResponse = await page.request.get("/media/knowledge.png");
  expect(mediaResponse.status()).toBe(200);
  expect(mediaResponse.headers()["content-type"]).toContain("image/png");

  await page.getByRole("link", { name: "了解工作方式" }).first().click();
  await expect(page).toHaveURL(/\/zh\/docs\/capabilities\/knowledge$/);
  await expect(page.getByRole("heading", { name: "企业知识库" })).toBeVisible();

  await page.getByRole("link", { name: "返回技术文档" }).click();
  await expect(page).toHaveURL(/\/zh\/docs$/);
  await expect(page.getByRole("heading", { name: "技术文档" })).toBeVisible();
});
