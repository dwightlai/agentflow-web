import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/app/App";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe("documentation center", () => {
  it("offers three documentation paths and a recommended start", async () => {
    renderAt("/zh/docs");

    expect(await screen.findByRole("heading", { name: "使用与技术文档" })).toBeVisible();
    expect(screen.getByRole("link", { name: "使用文档" })).toHaveAttribute("href", "/zh/docs/user-guide/quick-start");
    expect(screen.getAllByRole("link", { name: "技术文档" }).some((link) => link.getAttribute("href") === "/zh/docs/technical/architecture")).toBe(true);
    expect(screen.getByRole("link", { name: "开放 API" })).toHaveAttribute("href", "/zh/docs/api/getting-started");
    expect(screen.getByRole("link", { name: "阅读快速开始" })).toHaveAttribute("href", "/zh/docs/user-guide/quick-start");
    expect(screen.queryByRole("link", { name: "智能编研" })).not.toBeInTheDocument();
  });

  it("searches article titles, keywords, and section content", async () => {
    const { container } = renderAt("/zh/docs");

    fireEvent.change(await screen.findByRole("searchbox", { name: "搜索文档" }), {
      target: { value: "pgvector" }
    });

    const results = container.querySelector(".docs-search-results");
    expect(results).not.toBeNull();
    expect(within(results as HTMLElement).getByRole("link", { name: /向量存储/ }))
      .toHaveAttribute("href", "/zh/docs/technical/vector-stores");
    expect(screen.getByText(/找到 \d+ 条结果/)).toBeVisible();
  });

  it("renders a technical article with navigation and source metadata", async () => {
    renderAt("/zh/docs/technical/vector-stores");

    expect(await screen.findByRole("heading", { name: "向量存储", level: 1 })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Pgvector 实现边界" })).toBeVisible();
    expect(screen.getByText("CREATE EXTENSION IF NOT EXISTS vector;")).toBeVisible();
    expect(screen.getByText(/依据当前源码核验/)).toBeVisible();
    expect(screen.getByRole("navigation", { name: "本页目录" })).toBeVisible();
    expect(screen.getByRole("button", { name: "文档导航" })).toBeVisible();
    expect(screen.getByRole("link", { name: /上一篇/ })).toHaveAttribute("href", "/zh/docs/technical/knowledge-rag");
    expect(screen.getByRole("link", { name: /下一篇/ })).toHaveAttribute("href", "/zh/docs/technical/model-adapters");
  });

  it("renders matching English documentation", async () => {
    renderAt("/en/docs/api/authentication");

    expect(await screen.findByRole("heading", { name: "Authentication headers and caller context", level: 1 })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Required headers" })).toBeVisible();
    expect(screen.getByText("X-AGI-App-Code: YOUR_APP_CODE", { exact: false })).toBeVisible();
  });

  it("shows a documentation-local not-found state", async () => {
    renderAt("/zh/docs/technical/not-real");

    expect(await screen.findByRole("heading", { name: "未找到这篇文档" })).toBeVisible();
    expect(screen.getByRole("link", { name: "返回文档中心" })).toHaveAttribute("href", "/zh/docs");
  });
});
