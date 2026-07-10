import { expect, test } from "@playwright/test";

test("searches and reads Chinese technical documentation", async ({ page }) => {
  await page.goto("/zh/docs");
  await page.getByRole("searchbox", { name: "搜索文档" }).fill("pgvector");
  await page.locator(".docs-search-results").getByRole("link", { name: /向量存储/ }).click();

  await expect(page).toHaveURL(/\/zh\/docs\/technical\/vector-stores$/);
  await expect(page.getByRole("heading", { name: "向量存储", level: 1 })).toBeVisible();
  await expect(page.getByText("CREATE EXTENSION IF NOT EXISTS vector;")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "本页目录" })).toBeVisible();
});

test("keeps a deep documentation route while switching language", async ({ page }) => {
  await page.goto("/zh/docs/api/authentication");
  await page.getByTestId("desktop-language-switcher").getByRole("link", { name: "English" }).click();

  await expect(page).toHaveURL(/\/en\/docs\/api\/authentication$/);
  await expect(page.getByRole("heading", { name: "Authentication headers and caller context", level: 1 })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Required headers" })).toBeVisible();
});

test("opens and closes mobile documentation navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zh/docs/user-guide/knowledge-base");

  await page.getByRole("button", { name: "文档导航", exact: true }).click();
  await expect(page.locator(".docs-sidebar")).toHaveClass(/is-open/);
  await page.locator(".docs-sidebar").getByRole("link", { name: "工作流创建、调试与发布" }).click();
  await expect(page).toHaveURL(/\/zh\/docs\/user-guide\/workflow-building$/);
  await expect(page.locator(".docs-sidebar")).not.toHaveClass(/is-open/);
  await expect(page.locator("body")).toHaveCSS("overflow-x", "visible");
});
