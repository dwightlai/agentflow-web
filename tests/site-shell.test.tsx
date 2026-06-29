import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ProductMedia } from "../src/shared/ProductMedia";
import { SiteShell } from "../src/shared/SiteShell";

function renderShell() {
  return render(
    <MemoryRouter>
      <SiteShell>
        <h1>页面内容</h1>
      </SiteShell>
    </MemoryRouter>
  );
}

describe("SiteShell", () => {
  it("shows the primary navigation, skip link, demo action, and footer", () => {
    renderShell();

    expect(screen.getByRole("navigation", { name: "主导航" })).toBeVisible();
    expect(screen.getByRole("link", { name: "跳至主要内容" })).toHaveAttribute(
      "href",
      "#main-content"
    );
    expect(screen.getAllByRole("link", { name: "开始体验" })[0]).toHaveAttribute(
      "href",
      "/demo"
    );
    expect(screen.getByRole("contentinfo")).toHaveTextContent("AIFlow");
  });

  it("exposes an accessible mobile menu toggle", () => {
    renderShell();
    const toggle = screen.getByRole("button", { name: "打开主菜单" });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAccessibleName("关闭主菜单");
  });
});

describe("ProductMedia", () => {
  it("preserves its ratio and shows a neutral fallback when loading fails", () => {
    render(
      <ProductMedia
        src="/media/missing.png"
        alt="产品工作流界面"
        caption="工作流编排"
        aspectRatio="16 / 10"
      />
    );

    const frame = screen.getByTestId("product-media-frame");
    expect(frame).toHaveStyle({ aspectRatio: "16 / 10" });

    fireEvent.error(screen.getByRole("img", { name: "产品工作流界面" }));
    expect(screen.getByRole("status")).toHaveTextContent("产品界面预览暂不可用");
    expect(screen.getByText("工作流编排")).toBeVisible();
  });
});
