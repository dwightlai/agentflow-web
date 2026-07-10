import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/app/App";

function renderAt(path: string) {
  const localized = path === "/" ? "/zh" : `/zh${path}`;
  return render(
    <MemoryRouter initialEntries={[localized]}>
      <App />
    </MemoryRouter>
  );
}

describe("marketing routes", () => {
  it("positions AGI Flow as an enterprise AI application platform", () => {
    const { container } = renderAt("/");

    expect(
      screen.getByRole("heading", { name: "构建并运营企业 AI 应用" })
    ).toBeVisible();
    expect(container.querySelector(".hero-product")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "AGI Flow" })).toBeVisible();
    expect(screen.getByRole("link", { name: "开始演示" })).toHaveAttribute(
      "href",
      "/zh/demo"
    );
  });

  it("presents the full platform capability set", () => {
    renderAt("/capabilities");

    expect(screen.getByRole("heading", { name: "产品能力" })).toBeVisible();
    for (const name of [
      "企业知识库",
      "AI 工作流",
      "业务智能体",
      "模型管理",
      "连接器与 API",
      "治理与审计"
    ]) {
      expect(screen.getByRole("heading", { name })).toBeVisible();
    }
  });

  it("uses a distinct semantic visual for every non-screenshot capability", () => {
    renderAt("/capabilities");

    for (const name of [
      "模型路由与配额示意",
      "连接器与开放接口示意",
      "分级授权与审计示意",
      "运行指标与异常定位示意"
    ]) {
      expect(screen.getByRole("img", { name })).toBeVisible();
    }
  });

  it("keeps smart research as a secondary solution case", () => {
    renderAt("/solutions");

    expect(screen.getByRole("heading", { name: "解决方案" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "档案智能编研" })).toBeVisible();
    expect(
      screen.queryByRole("link", { name: "智能编研" })
    ).not.toBeInTheDocument();
  });

  it("documents the enterprise technology foundation", () => {
    renderAt("/technology");

    expect(screen.getByRole("heading", { name: "技术架构" })).toBeVisible();
    for (const text of [
      "React / Vite",
      "Java / Spring",
      "PostgreSQL / 达梦",
      "OpenAPI",
      "私有化部署",
      "授权与审计"
    ]) {
      expect(screen.getByText(text)).toBeVisible();
    }
  });

  it("provides a docs index and working capability documentation routes", () => {
    const { unmount } = renderAt("/docs");

    expect(screen.getByRole("heading", { name: "使用与技术文档" })).toBeVisible();
    expect(
      screen.getByRole("link", { name: "使用文档" })
    ).toHaveAttribute("href", "/zh/docs/user-guide/quick-start");

    unmount();
    renderAt("/docs/user-guide/workflow-building");

    expect(screen.getByRole("heading", { name: "工作流创建、调试与发布", level: 1 })).toBeVisible();
    expect(screen.getByRole("link", { name: "返回文档中心" })).toHaveAttribute("href", "/zh/docs");
  });

  it("uses client-side links for capability documentation", () => {
    renderAt("/capabilities");

    expect(
      screen.getAllByRole("link", { name: "了解工作方式" })[0]
    ).toHaveAttribute("href", "/zh/docs/capabilities/knowledge");
  });
});
