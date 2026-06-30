import type { NodeKind, WorkflowEdge, WorkflowNode } from "../demo-types";

export function executionOrder(nodes: WorkflowNode[], edges: WorkflowEdge[]): string[] {
  const ids = new Set(nodes.map((node) => node.id));
  if (edges.some((edge) => !ids.has(edge.from) || !ids.has(edge.to))) return [];
  const start = nodes.find((node) => node.kind === "start");
  if (!start) return [];
  const order: string[] = [];
  const seen = new Set<string>();
  const visit = (id: string) => {
    if (seen.has(id)) return;
    seen.add(id);
    order.push(id);
    edges.filter((edge) => edge.from === id).forEach((edge) => visit(edge.to));
  };
  visit(start.id);
  return order;
}

export function validateWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]) {
  const starts = nodes.filter((node) => node.kind === "start");
  const ends = nodes.filter((node) => node.kind === "end");
  const order = executionOrder(nodes, edges);
  const outgoing = new Map(nodes.map((node) => [node.id, edges.filter((edge) => edge.from === node.id).map((edge) => edge.to)]));
  const colors = new Map<string, "visiting" | "visited">();
  const hasCycleFrom = (id: string): boolean => {
    if (colors.get(id) === "visiting") return true;
    if (colors.get(id) === "visited") return false;
    colors.set(id, "visiting");
    if ((outgoing.get(id) ?? []).some(hasCycleFrom)) return true;
    colors.set(id, "visited");
    return false;
  };
  const hasCycle = starts.some((node) => hasCycleFrom(node.id));
  const canReachEnd = new Set(ends.map((node) => node.id));
  let changed = true;
  while (changed) {
    changed = false;
    for (const edge of edges) {
      if (canReachEnd.has(edge.to) && !canReachEnd.has(edge.from)) {
        canReachEnd.add(edge.from);
        changed = true;
      }
    }
  }
  const valid = starts.length === 1 && ends.length >= 1 && order.length === nodes.length &&
    !hasCycle && nodes.every((node) => canReachEnd.has(node.id)) &&
    ends.every((node) => order.includes(node.id)) && edges.length >= nodes.length - 1;
  return { valid, reason: valid ? null : "invalid-graph" as const };
}

export function addWorkflowNode(nodes: WorkflowNode[], kind: NodeKind, template: WorkflowNode): WorkflowNode[] {
  if (!template) {
    throw new Error("A localized node template is required");
  }
  const id = `${kind}-${nodes.filter((node) => node.kind === kind).length + 1}`;
  return [...nodes, { ...template, id, kind }];
}

export function addNodeToWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[], kind: NodeKind, template: WorkflowNode) {
  const nextNodes = addWorkflowNode(nodes, kind, template);
  const added = nextNodes[nextNodes.length - 1];
  if (!nodes.length) return { nodes: nextNodes, edges: [] };
  const end = nodes.find((node) => node.kind === "end");
  if (end && kind !== "end") {
    const incoming = edges.find((edge) => edge.to === end.id);
    const retained = incoming ? edges.filter((edge) => edge !== incoming) : edges;
    return {
      nodes: [...nodes.filter((node) => node.id !== end.id), added, end],
      edges: [...retained, ...(incoming ? [{ from: incoming.from, to: added.id }] : []), { from: added.id, to: end.id }]
    };
  }
  return { nodes: nextNodes, edges: [...edges, { from: nodes[nodes.length - 1].id, to: added.id }] };
}

export function updateWorkflowNode(nodes: WorkflowNode[], id: string, patch: Partial<WorkflowNode>) {
  return nodes.map((node) => node.id === id ? { ...node, ...patch, id: node.id, kind: node.kind } : node);
}
