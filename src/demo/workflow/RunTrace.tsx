import type { NodeRunStatus, WorkflowNode } from "../demo-types";

export type NodeRecord = { status: NodeRunStatus; input: string; output: string; elapsed: number; log: string };

export function RunTrace({ nodes, records, selectedId }: { nodes: WorkflowNode[]; records: Record<string, NodeRecord>; selectedId?: string }) {
  const selected = selectedId ? nodes.find((node) => node.id === selectedId) : undefined;
  const record = selected ? records[selected.id] : undefined;
  return <aside className="trace-panel"><h3>节点运行轨迹</h3><ol>{nodes.map((node) => <li key={node.id}><span>{node.title}</span><small>{records[node.id]?.status === "succeeded" ? "成功" : records[node.id]?.status === "failed" ? "失败" : records[node.id]?.status === "running" ? "运行中" : "等待"}</small></li>)}</ol>{selected && record && <div className="trace-detail"><strong>{selected.title}</strong><p>输入：{record.input}</p><p>输出：{record.output}</p><small>日志：{record.log}，耗时 {record.elapsed} ms</small></div>}</aside>;
}
