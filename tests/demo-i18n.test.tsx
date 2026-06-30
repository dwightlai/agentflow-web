import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/app/App";
import { createDemoStore } from "../src/demo/demo-store";
import { DemoCenterPage } from "../src/demo/DemoCenterPage";
import i18n from "../src/i18n/i18n";

function renderApp(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

describe("demo localization", () => {
  it("uses independent English documents, questions, retrieval data, and workflow nodes", async () => {
    renderApp("/en/demo");

    expect(await screen.findByRole("heading", { name: "From documents to a business agent" })).toBeVisible();
    expect(screen.getByText("Employee Travel Policy.pdf")).toBeVisible();
    expect(screen.getAllByText("What is the hotel limit for a business trip to Shanghai?").length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Start parsing" }));
    await waitFor(() => expect(screen.getByText(/knowledge chunks created/)).toBeVisible());
    fireEvent.click(screen.getByRole("button", { name: "Retrieve answer" }));
    await waitFor(() => expect(screen.getByText(/Tier-one cities have a hotel limit/)).toBeVisible());
  });

  it("localizes English agent answers, citations, execution trace, errors, and product bridge", async () => {
    await i18n.changeLanguage("en");
    const store = createDemoStore({ completed: ["knowledge", "workflow"] });
    render(<MemoryRouter initialEntries={["/en/demo"]}><DemoCenterPage store={store} /></MemoryRouter>);

    fireEvent.click(screen.getByRole("button", { name: /03 · Agent/ }));
    fireEvent.click(screen.getByRole("button", { name: "Send sample question" }));
    await waitFor(() => expect(screen.getAllByText(/Employee Travel Policy.pdf/).length).toBeGreaterThan(0));
    fireEvent.click(screen.getByRole("button", { name: "View execution trace" }));
    expect(screen.getByText(/Intent detected: travel policy inquiry/)).toBeVisible();
    expect(screen.getByRole("button", { name: "Open product" })).toBeVisible();
  });

  it("cancels old-language async work on locale change without clearing progress", async () => {
    sessionStorage.setItem("aiflow-demo", JSON.stringify({scenarioId:"enterprise-policy",completed:["knowledge"]}));
    renderApp("/zh/demo");

    fireEvent.click(screen.getByRole("button", { name: /01 · 知识库/ }));
    fireEvent.click(screen.getByRole("button", { name: "开始解析" }));
    fireEvent.click(screen.getAllByRole("link", { name: "English" })[0]);

    expect(await screen.findByRole("heading", { name: "From documents to a business agent" })).toBeVisible();
    await waitFor(() => expect(screen.queryByText("读取文档")).not.toBeInTheDocument());
    expect(JSON.parse(sessionStorage.getItem("aiflow-demo") ?? "{}").completed).toEqual(["knowledge"]);
    expect(screen.queryByText(/国内出差住宿标准/)).not.toBeInTheDocument();
  });
});
