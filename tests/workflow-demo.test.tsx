import { act, fireEvent, render, screen } from "@testing-library/react";
import { enterpriseScenario, failureScenario } from "../src/demo/demo-scenarios";
import { WorkflowDemo } from "../src/demo/workflow/WorkflowDemo";
import { getDemoScenarios } from "../src/demo/demo-scenarios";
import i18n from "../src/i18n/i18n";

const callbacks = { onStart: vi.fn(), onComplete: vi.fn(), onFail: vi.fn(), onNext: vi.fn() };

describe("WorkflowDemo", () => {
  beforeEach(() => vi.clearAllMocks());

  it("renders explicit edges, adds nodes, and edits key parameters", () => {
    render(<WorkflowDemo scenario={enterpriseScenario} {...callbacks} />);
    fireEvent.click(screen.getByRole("button", { name: "应用推荐流程" }));
    expect(screen.getAllByTestId("workflow-edge")).toHaveLength(5);
    fireEvent.click(screen.getByRole("button", { name: "添加知识检索节点" }));
    expect(screen.getAllByTestId("workflow-node")).toHaveLength(7);
    fireEvent.click(screen.getByRole("button", { name: "大模型节点详情" }));
    fireEvent.change(screen.getByLabelText("节点说明"), { target: { value: "生成合规回答" } });
    fireEvent.change(screen.getByLabelText("模型温度"), { target: { value: "0.1" } });
    expect(screen.getByDisplayValue("生成合规回答")).toBeVisible();
    expect(screen.getByDisplayValue("0.1")).toBeVisible();
  });

  it("offers all six node kinds and creates a runnable connected workflow", async () => {
    render(<WorkflowDemo scenario={enterpriseScenario} {...callbacks} />);
    for (const label of ["开始", "问题分类", "知识检索", "大模型", "条件判断", "结束"]) {
      fireEvent.click(screen.getByRole("button", { name: `添加${label}节点` }));
    }
    expect(screen.getAllByTestId("workflow-node")).toHaveLength(6);
    expect(screen.getAllByTestId("workflow-edge")).toHaveLength(5);
    fireEvent.click(screen.getByRole("button", { name: "运行调试" }));
    expect(await screen.findByText("运行成功")).toBeVisible();
  });

  it("renders localized English labels for all six node kinds", async () => {
    await i18n.changeLanguage("en");
    const scenario = getDemoScenarios(i18n.getFixedT("en", "demo"))[0];
    const { container } = render(<WorkflowDemo scenario={scenario} {...callbacks} />);

    fireEvent.click(screen.getByRole("button", { name: "Apply recommended workflow" }));

    expect(
      Array.from(container.querySelectorAll(".workflow-node > small")).map(
        (element) => element.textContent
      )
    ).toEqual(["Start", "Classifier", "Knowledge", "Model", "Condition", "End"]);
  });

  it("evolves node states, records failure, and retry reruns to success", async () => {
    render(<WorkflowDemo scenario={failureScenario} {...callbacks} />);
    fireEvent.click(screen.getByRole("button", { name: "应用推荐流程" }));
    fireEvent.click(screen.getByRole("button", { name: "运行调试" }));
    expect(await screen.findByText("大模型节点运行失败")).toBeVisible();
    expect(screen.getByText(/模拟模型服务暂时不可用/)).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "重新运行" }));
    expect(await screen.findByText("运行成功")).toBeVisible();
    expect(screen.getAllByText("成功")).toHaveLength(6);
    expect(callbacks.onComplete).toHaveBeenCalledTimes(1);
  });

  it("cancels a run on reset and locks graph controls while running", async () => {
    vi.useFakeTimers();
    render(<WorkflowDemo scenario={enterpriseScenario} {...callbacks} />);
    fireEvent.click(screen.getByRole("button", { name: "应用推荐流程" }));
    fireEvent.click(screen.getByRole("button", { name: "运行调试" }));
    expect(screen.getByRole("button", { name: "运行调试" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "添加知识检索节点" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "重置工作流" }));
    await act(async () => vi.runAllTimers());
    expect(screen.queryByText("运行成功")).not.toBeInTheDocument();
    expect(callbacks.onComplete).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("reports validation failure through start then fail callbacks", () => {
    render(<WorkflowDemo scenario={enterpriseScenario} {...callbacks} />);
    fireEvent.click(screen.getByRole("button", { name: "添加开始节点" }));
    fireEvent.click(screen.getByRole("button", { name: "运行调试" }));
    expect(callbacks.onStart).toHaveBeenCalledOnce();
    expect(callbacks.onFail).toHaveBeenCalledOnce();
  });
});
