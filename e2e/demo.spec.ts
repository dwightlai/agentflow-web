import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/zh/demo");
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
});

test("visitor completes the knowledge, workflow, and agent demo", async ({ page }) => {
  await page.getByRole("button", { name: "开始解析" }).click();
  await expect(page.getByText("已生成 3 个知识切片")).toBeVisible();
  await page.getByRole("button", { name: "检索答案" }).click();
  await expect(page.getByText("96% 相关")).toBeVisible();
  await page.getByRole("button", { name: "进入工作流演示" }).click();
  await page.getByRole("button", { name: "应用推荐流程" }).click();
  await expect(page.getByTestId("workflow-node")).toHaveCount(6);
  await page.getByRole("button", { name: "运行调试" }).click();
  await expect(page.getByText("运行成功")).toBeVisible();
  await page.getByRole("button", { name: "发布为智能体" }).click();
  await page.getByRole("button", { name: "发送示例问题" }).click();
  await expect(page.getByText("演示完成")).toBeVisible();
  await expect(page.getByText("员工差旅管理办法.pdf")).toHaveCount(2);
  await page.getByRole("button", { name: "查看运行轨迹" }).click();
  await expect(page.getByText("问题分类 → 知识检索 → 大模型")).toBeVisible();
});

test("mobile reduced-motion demo has no horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "开始解析" }).click();
  await expect(page.getByText("已生成 3 个知识切片")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test("mobile failure fixture retries every stage and globally resets", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByLabel("演示场景").selectOption("deterministic-failure");
  await page.getByRole("button", { name: "开始解析" }).click();
  await page.getByRole("button", { name: "重试解析" }).click();
  await page.getByRole("button", { name: "检索答案" }).click();
  await page.getByRole("button", { name: "重试检索" }).click();
  await page.getByRole("button", { name: "进入工作流演示" }).click();
  await page.getByRole("button", { name: "应用推荐流程" }).click();
  await page.getByRole("button", { name: "运行调试" }).click();
  await page.getByRole("button", { name: "重新运行" }).click();
  await expect(page.getByText("运行成功")).toBeVisible();
  await page.getByRole("button", { name: "发布为智能体" }).click();
  await page.getByRole("button", { name: "发送示例问题" }).click();
  await page.getByRole("button", { name: "重试回答" }).click();
  await expect(page.getByText("演示完成")).toBeVisible();
  await page.getByRole("button", { name: "重新体验" }).click();
  await expect(page.getByRole("button", { name: "开始解析" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBe(false);
});
