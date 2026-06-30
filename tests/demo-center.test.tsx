import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { DemoCenterPage } from "../src/demo/DemoCenterPage";
import { createDemoStore } from "../src/demo/demo-store";

function renderDemo(completed: ("knowledge" | "workflow" | "agent")[] = []) {
  const store = createDemoStore({ completed });
  return {
    ...render(
      <MemoryRouter>
        <DemoCenterPage store={store} />
      </MemoryRouter>
    )
  };
}

it("completes knowledge retrieval and unlocks workflow", async () => {
  renderDemo();
  fireEvent.click(screen.getByRole("button", { name: "开始解析" }));
  expect(await screen.findByText("已生成 3 个知识切片")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "检索答案" }));
  expect(await screen.findByText("96% 相关")).toBeVisible();
  expect(screen.getAllByText(/员工差旅管理办法\.pdf/)[0]).toBeVisible();
  expect(screen.getByRole("button", { name: "进入工作流演示" })).toBeEnabled();
});

it("runs the six-node workflow and exposes node traces", async () => {
  renderDemo(["knowledge"]);
  fireEvent.click(screen.getByRole("button", { name: "应用推荐流程" }));
  expect(screen.getAllByTestId("workflow-node")).toHaveLength(6);
  fireEvent.click(screen.getByRole("button", { name: "运行调试" }));
  expect(await screen.findByText("运行成功")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "知识检索节点详情" }));
  expect(screen.getByText("输出：3 条知识片段")).toBeVisible();
});

it("streams a multi-turn answer with citations and completes the demo", async () => {
  renderDemo(["knowledge", "workflow"]);
  fireEvent.click(screen.getByRole("button", { name: "发送示例问题" }));
  expect((await screen.findAllByText("员工差旅管理办法.pdf"))[0]).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "查看运行轨迹" }));
  expect(screen.getByText("问题分类 → 知识检索 → 大模型")).toBeVisible();
  expect(screen.getByText("演示完成")).toBeVisible();
});

it("restarting from the agent performs a global reset", async () => {
  const store = createDemoStore({ completed: ["knowledge", "workflow"] });
  render(
    <MemoryRouter>
      <DemoCenterPage store={store} />
    </MemoryRouter>
  );
  fireEvent.click(screen.getByRole("button", { name: "发送示例问题" }));
  expect(await screen.findByText("演示完成")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "重新体验" }));
  expect(store.getState().completed).toEqual([]);
  expect(screen.getByRole("button", { name: "开始解析" })).toBeVisible();
  expect(screen.getByRole("button", { name: /工作流/ })).toBeDisabled();
});

it("resets local knowledge state when switching scenarios", async () => {
  renderDemo();
  fireEvent.click(screen.getByRole("button", { name: "开始解析" }));
  expect(await screen.findByText("已生成 3 个知识切片")).toBeVisible();
  fireEvent.change(screen.getByRole("combobox", { name: "演示场景" }), { target: { value: "deterministic-failure" } });
  expect(screen.queryByText("已生成 3 个知识切片")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "检索答案" })).toBeDisabled();
});

it("cancels in-flight knowledge work when switching scenarios", async () => {
  vi.useFakeTimers();
  renderDemo();
  fireEvent.click(screen.getByRole("button", { name: "开始解析" }));
  fireEvent.change(screen.getByRole("combobox", { name: "演示场景" }), { target: { value: "deterministic-failure" } });
  await act(async () => vi.runAllTimers());
  expect(screen.queryByText(/已生成/)).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "检索答案" })).toBeDisabled();
  vi.useRealTimers();
});
