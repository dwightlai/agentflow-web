import { act, fireEvent, render, screen } from "@testing-library/react";
import { enterpriseScenario, failureScenario } from "../src/demo/demo-scenarios";
import { AgentDemo } from "../src/demo/agent/AgentDemo";
import { streamChunks } from "../src/demo/agent/conversation-simulator";

describe("AgentDemo", () => {
  it("matches a first-turn suggestion by its actual question", async () => {
    render(<AgentDemo scenario={enterpriseScenario} onComplete={vi.fn()} onReset={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "那报销需要在多久内完成？" }));
    expect(await screen.findByText("费用报销规范.docx")).toBeVisible();
    expect(screen.getByText(/10 个工作日内提交报销/)).toBeVisible();
    expect(screen.queryByText("员工差旅管理办法.pdf")).not.toBeInTheDocument();
  });

  it("retries a failed response and supports a second turn", async () => {
    render(<AgentDemo scenario={failureScenario} onComplete={vi.fn()} onReset={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "发送示例问题" }));
    expect(await screen.findByText("智能体运行失败，请重试。")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "重试回答" }));
    expect((await screen.findAllByText("员工差旅管理办法.pdf"))[0]).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "那报销需要在多久内完成？" }));
    expect(await screen.findByText("费用报销规范.docx")).toBeVisible();
    expect(screen.getAllByText("你")).toHaveLength(2);
  });

  it("cancels an active stream after a partial chunk without completing", async () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<AgentDemo scenario={enterpriseScenario} onComplete={onComplete} onReset={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "发送示例问题" }));
    await act(async () => vi.advanceTimersByTime(25));
    expect(screen.getByText("根据公司差旅制度，")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "停止生成" }));
    await act(async () => vi.runAllTimers());
    expect(screen.getByText("生成已停止")).toBeVisible();
    expect(onComplete).not.toHaveBeenCalled();
    expect(screen.queryByText("演示完成")).not.toBeInTheDocument();
    vi.useRealTimers();
  });

  it("streams immediately for reduced motion and cancel prevents completion", () => {
    vi.useFakeTimers();
    const original = window.matchMedia;
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });
    const chunks: string[] = [];
    const done = vi.fn();
    const cancel = streamChunks(["A", "B"], (item) => chunks.push(item), done);
    vi.runAllTimers();
    expect(chunks).toEqual(["A", "B"]);
    expect(done).toHaveBeenCalledOnce();
    cancel();
    window.matchMedia = original;
    vi.useRealTimers();
  });
});
