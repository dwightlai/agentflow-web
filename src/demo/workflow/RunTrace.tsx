import type { NodeRunStatus, WorkflowNode } from "../demo-types";
import { useTranslation } from "react-i18next";

export type NodeRecord = { status: NodeRunStatus; input: string; output: string; elapsed: number; log: string };

export function RunTrace({ nodes, records, selectedId }: { nodes: WorkflowNode[]; records: Record<string, NodeRecord>; selectedId?: string }) {
  const { t } = useTranslation("demo");
  const selected = selectedId ? nodes.find((node) => node.id === selectedId) : undefined;
  const record = selected ? records[selected.id] : undefined;
  return <aside className="trace-panel"><h3>{t("workflow.trace")}</h3><ol>{nodes.map((node) => <li key={node.id}><span>{node.title}</span><small>{t(`workflow.statuses.${records[node.id]?.status ?? "idle"}`)}</small></li>)}</ol>{selected && record && <div className="trace-detail"><strong>{selected.title}</strong><p>{t("workflow.input",{value:record.input})}</p><p>{t("workflow.output",{value:record.output})}</p><small>{t("workflow.log",{value:record.log,elapsed:record.elapsed})}</small></div>}</aside>;
}
