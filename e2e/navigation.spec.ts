import { expect, test } from "@playwright/test";

test("navigates through capabilities and documentation without broken links", async ({
  page
}) => {
  await page.goto("/zh");
  await page.getByRole("link", { name: "产品能力", exact: true }).click();

  await expect(page).toHaveURL(/\/zh\/capabilities$/);
  await expect(page).toHaveTitle("产品能力 | AGI Flow");
  await expect(page.locator("#main-content")).toBeFocused();

  const mediaResponse = await page.request.get("/media/knowledge.png");
  expect(mediaResponse.status()).toBe(200);
  expect(mediaResponse.headers()["content-type"]).toContain("image/png");

  await page.getByRole("link", { name: "了解工作方式" }).first().click();
  await expect(page).toHaveURL(/\/zh\/docs\/user-guide\/knowledge-base$/);
  await expect(page.getByRole("heading", { name: "知识库与检索验证", level: 1 })).toBeVisible();

  await page.getByRole("link", { name: "返回文档中心" }).click();
  await expect(page).toHaveURL(/\/zh\/docs$/);
  await expect(page.getByRole("heading", { name: "使用与技术文档" })).toBeVisible();
});
