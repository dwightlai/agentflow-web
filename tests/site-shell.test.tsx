import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/app/App";
import { ProductMedia } from "../src/shared/ProductMedia";
import { SiteShell } from "../src/shared/SiteShell";

function renderShell() {
  return render(
    <MemoryRouter initialEntries={["/zh"]}>
      <SiteShell>
        <h1>页面内容</h1>
      </SiteShell>
    </MemoryRouter>
  );
}

describe("SiteShell", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("shows the primary navigation, skip link, demo action, and footer", () => {
    renderShell();

    expect(screen.getByRole("navigation", { name: "主导航" })).toBeVisible();
    expect(screen.getByRole("link", { name: "跳至主要内容" })).toHaveAttribute(
      "href",
      "#main-content"
    );
    expect(screen.getAllByRole("link", { name: "开始体验" })[0]).toHaveAttribute(
      "href",
      "/zh/demo"
    );
    expect(screen.getByRole("contentinfo")).toHaveTextContent("AGI Flow");
    expect(screen.getByRole("link", { name: /联系我们 agiworkflow@126.com/ })).toHaveAttribute(
      "href",
      "mailto:agiworkflow@126.com"
    );
  });

  it("exposes an accessible mobile menu toggle", () => {
    renderShell();
    const toggle = screen.getByRole("button", { name: "打开主菜单" });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAccessibleName("关闭主菜单");
  });

  it("uses the guarded server bridge for product launch", () => {
    renderShell();

    expect(screen.getByRole("button", { name: "进入真实产品" })).toBeEnabled();
  });

  it("updates route metadata, scroll position, and main-content focus", async () => {
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo;
    render(
      <MemoryRouter initialEntries={["/zh"]}>
        <App />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("link", { name: "产品能力" }));

    await waitFor(() => {
      expect(document.title).toBe("产品能力 | AGI Flow");
      expect(document.activeElement).toBe(
        document.getElementById("main-content")
      );
    });
    expect(scrollTo).toHaveBeenLastCalledWith(0, 0);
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
