import { createDemoStore } from "../src/demo/demo-store";

describe("demo store", () => {
  beforeEach(() => sessionStorage.clear());

  it("only completes stages in strict order", () => {
    const store = createDemoStore();
    store.getState().completeStage("workflow");
    expect(store.getState().completed).toEqual([]);
    store.getState().completeStage("knowledge");
    expect(store.getState().completed).toEqual([]);
    store.getState().startStage("knowledge");
    store.getState().completeStage("knowledge");
    expect(store.getState().statuses.knowledge).toBe("succeeded");
    store.getState().completeStage("agent");
    expect(store.getState().completed).toEqual(["knowledge"]);
    store.getState().startStage("workflow");
    store.getState().completeStage("workflow");
    store.getState().startStage("agent");
    store.getState().completeStage("agent");
    expect(store.getState().completed).toEqual(["knowledge", "workflow", "agent"]);
  });

  it("does not succeed a failed or idle stage", () => {
    const store = createDemoStore();
    store.getState().completeStage("knowledge");
    store.getState().failStage("knowledge");
    store.getState().completeStage("knowledge");
    expect(store.getState().completed).toEqual([]);
  });

  it("cleans malformed and out-of-order session state while hydrating", () => {
    sessionStorage.setItem("aiflow-demo", JSON.stringify({
      scenarioId: "missing",
      completed: ["agent", "knowledge", "bogus", "workflow"]
    }));
    const store = createDemoStore();
    expect(store.getState().scenarioId).toBe("enterprise-policy");
    expect(store.getState().completed).toEqual([]);
    expect(JSON.parse(sessionStorage.getItem("aiflow-demo") ?? "{}")).toEqual({
      scenarioId: "enterprise-policy",
      completed: []
    });
  });

  it("restores a legal session prefix and reset clears all runtime state", () => {
    sessionStorage.setItem("aiflow-demo", JSON.stringify({
      scenarioId: "enterprise-policy",
      completed: ["knowledge", "workflow"]
    }));
    const store = createDemoStore();
    expect(store.getState().canOpen("agent")).toBe(true);
    store.getState().failStage("agent");
    store.getState().reset();
    expect(store.getState().completed).toEqual([]);
    expect(store.getState().statuses).toEqual({ knowledge: "idle", workflow: "idle", agent: "idle" });
  });
});
