import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { App } from "../src/app/App";

function LocationProbe() {
  const location = useLocation();
  return <output data-testid="location">{`${location.pathname}${location.search}${location.hash}`}</output>;
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <LocationProbe />
    </MemoryRouter>
  );
}

describe("marketing localization", () => {
  it("renders complete English marketing and structured capability content", async () => {
    renderAt("/en/capabilities");

    expect(await screen.findByRole("heading", { name: "Platform capabilities" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Enterprise knowledge base" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "AI workflows" })).toBeVisible();
    expect(screen.getByRole("img", { name: "Model routing and quota diagram" })).toBeVisible();
    expect(screen.queryByText("产品能力")).not.toBeInTheDocument();
  });

  it("renders Chinese docs and keeps every internal link in the current locale", async () => {
    renderAt("/zh/docs");

    expect(await screen.findByRole("heading", { name: "技术文档" })).toBeVisible();
    const links = screen.getAllByRole("link");
    const internalHrefs = links
      .filter((link) => !link.closest(".language-switcher"))
      .map((link) => link.getAttribute("href"))
      .filter((href): href is string => Boolean(href?.startsWith("/")));

    expect(internalHrefs.length).toBeGreaterThan(0);
    expect(internalHrefs.every((href) => href.startsWith("/zh"))).toBe(true);
    expect(screen.getByRole("link", { name: "企业知识库" })).toHaveAttribute(
      "href",
      "/zh/docs/capabilities/knowledge"
    );
  });

  it("switches locale from desktop while preserving path, query, and hash", async () => {
    renderAt("/zh/solutions?source=nav#case");

    const desktopSwitcher = screen.getByTestId("desktop-language-switcher");
    fireEvent.click(within(desktopSwitcher).getByRole("link", { name: "English" }));

    await waitFor(() => {
      expect(screen.getByTestId("location")).toHaveTextContent(
        "/en/solutions?source=nav#case"
      );
    });
    expect(within(desktopSwitcher).getByRole("link", { name: "English" })).toHaveAttribute(
      "aria-current",
      "true"
    );
  });

  it("offers the same accessible language controls in the mobile menu", async () => {
    renderAt("/en");

    fireEvent.click(await screen.findByRole("button", { name: "Open main menu" }));
    const mobileSwitcher = screen.getByTestId("mobile-language-switcher");

    expect(within(mobileSwitcher).getByRole("link", { name: "English" })).toHaveAttribute(
      "aria-current",
      "true"
    );
    expect(within(mobileSwitcher).getByRole("link", { name: "简体中文" })).toHaveAttribute(
      "href",
      "/zh"
    );
  });
});
