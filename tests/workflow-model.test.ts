import { enterpriseScenario } from "../src/demo/demo-scenarios";
import { addNodeToWorkflow, addWorkflowNode, executionOrder, updateWorkflowNode, validateWorkflow } from "../src/demo/workflow/workflow-model";

describe("workflow model", () => {
  it("rejects disconnected and dangling edges", () => {
    expect(validateWorkflow(enterpriseScenario.workflow.nodes, enterpriseScenario.workflow.edges.slice(0, 2)).valid).toBe(false);
    expect(validateWorkflow(enterpriseScenario.workflow.nodes, [{ from: "start", to: "missing" }]).valid).toBe(false);
  });

  it("rejects cycles even when every node is reachable", () => {
    const cyclic = [...enterpriseScenario.workflow.edges, { from: "model", to: "classify" }];
    expect(validateWorkflow(enterpriseScenario.workflow.nodes, cyclic)).toMatchObject({ valid: false });
  });

  it("rejects any reachable branch that cannot reach an end", () => {
    const nodes = addWorkflowNode(enterpriseScenario.workflow.nodes, "knowledge", enterpriseScenario.workflow.nodes[2]);
    const deadEnd = [...enterpriseScenario.workflow.edges, { from: "classify", to: nodes[6].id }];
    expect(validateWorkflow(nodes, deadEnd)).toMatchObject({ valid: false });
  });

  it("derives a deterministic connected execution order", () => {
    expect(executionOrder(enterpriseScenario.workflow.nodes, enterpriseScenario.workflow.edges)).toEqual([
      "start", "classify", "retrieve", "model", "condition", "end"
    ]);
  });

  it("adds a supported node and edits key parameters", () => {
    const added = addWorkflowNode(enterpriseScenario.workflow.nodes, "knowledge", enterpriseScenario.workflow.nodes[2]);
    expect(added).toHaveLength(7);
    const edited = updateWorkflowNode(added, added[6].id, { description: "检索政策库", temperature: 0.2 });
    expect(edited[6]).toMatchObject({ description: "检索政策库", temperature: 0.2 });
  });

  it("builds a runnable recommended chain from all six node kinds", () => {
    let graph = { nodes: [], edges: [] } as typeof enterpriseScenario.workflow;
    for (const kind of ["start", "classifier", "knowledge", "model", "condition", "end"] as const) {
      graph = addNodeToWorkflow(
        graph.nodes,
        graph.edges,
        kind,
        enterpriseScenario.workflow.nodes.find((node) => node.kind === kind)!
      );
    }
    expect(graph.nodes.map((node) => node.kind)).toEqual(["start", "classifier", "knowledge", "model", "condition", "end"]);
    expect(graph.edges).toHaveLength(5);
    expect(validateWorkflow(graph.nodes, graph.edges).valid).toBe(true);
  });

  it("refuses to synthesize user-facing copy when no node template is supplied", () => {
    // @ts-expect-error Runtime guard protects non-TypeScript consumers.
    expect(() => addWorkflowNode([], "knowledge")).toThrow(
      "A localized node template is required"
    );
  });
});
