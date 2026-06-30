export type DemoStage = "knowledge" | "workflow" | "agent";
export type DemoStatus = "idle" | "running" | "succeeded" | "failed";
export type NodeKind = "start" | "classifier" | "knowledge" | "model" | "condition" | "end";
export type NodeRunStatus = "idle" | "running" | "succeeded" | "failed";

export type DemoDocument = { id: string; name: string; type: string; size: string; pages: number };
export type RetrievalChunk = {
  id: string; documentId: string; source: string; page: number; content: string; relevance: number;
};
export type WorkflowNode = {
  id: string; kind: NodeKind; title: string; description: string;
  input: string; output: string; elapsed: number; temperature?: number; topK?: number;
};
export type WorkflowEdge = { from: string; to: string };
export type WorkflowFixture = { nodes: WorkflowNode[]; edges: WorkflowEdge[] };
export type ConversationFixture = {
  question: string; answer: string[]; citations: RetrievalChunk[];
};
export type FailureFixture = {
  parse?: boolean; retrieval?: boolean; workflowNodeId?: string; agent?: boolean;
};
export type DemoScenario = {
  id: string; title: string; documents: DemoDocument[]; chunks: RetrievalChunk[];
  questions: string[]; workflow: WorkflowFixture; conversations: ConversationFixture[];
  failures?: FailureFixture;
};
