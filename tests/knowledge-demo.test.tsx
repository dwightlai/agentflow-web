import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { enterpriseScenario, failureScenario } from "../src/demo/demo-scenarios";
import { KnowledgeDemo } from "../src/demo/knowledge/KnowledgeDemo";

const callbacks = { onStart: vi.fn(), onComplete: vi.fn(), onFail: vi.fn(), onNext: vi.fn() };

describe("KnowledgeDemo", () => {
  beforeEach(() => vi.clearAllMocks());

  it("parses and retrieves only selected documents", async () => {
    render(<KnowledgeDemo scenario={enterpriseScenario} {...callbacks} />);
    fireEvent.click(screen.getByRole("checkbox", { name: /费用报销规范/ }));
    fireEvent.click(screen.getByRole("checkbox", { name: /员工休假制度/ }));
    fireEvent.click(screen.getByRole("button", { name: "开始解析" }));
    expect(await screen.findByText("已生成 2 个知识切片")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "检索答案" }));
    const results = await screen.findByTestId("retrieval-results");
    expect(within(results).getByText("96% 相关")).toBeVisible();
    expect(within(results).queryByText("89% 相关")).not.toBeInTheDocument();
  });

  it("retries deterministic parse and retrieval failures", async () => {
    render(<KnowledgeDemo scenario={failureScenario} {...callbacks} />);
    fireEvent.click(screen.getByRole("button", { name: "开始解析" }));
    expect(await screen.findByText("解析失败，请重试。")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "重试解析" }));
    expect(await screen.findByText("已生成 3 个知识切片")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "检索答案" }));
    expect(await screen.findByText("检索失败，请重试。")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "重试检索" }));
    expect(await screen.findByTestId("retrieval-results")).toBeVisible();
  });

  it("cancels stale parsing on reset and locks mutable controls while running", async () => {
    vi.useFakeTimers();
    render(<KnowledgeDemo scenario={enterpriseScenario} {...callbacks} />);
    fireEvent.click(screen.getByRole("button", { name: "开始解析" }));
    expect(screen.getByRole("button", { name: "开始解析" })).toBeDisabled();
    expect(screen.getByRole("checkbox", { name: /员工差旅管理办法/ })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "重置知识库步骤" }));
    await act(async () => vi.runAllTimers());
    expect(screen.queryByText(/已生成/)).not.toBeInTheDocument();
    vi.useRealTimers();
  });

  it("gives the question selector an accessible name", () => {
    render(<KnowledgeDemo scenario={enterpriseScenario} {...callbacks} />);
    expect(screen.getByRole("combobox", { name: "选择示例问题" })).toBeVisible();
  });
});
