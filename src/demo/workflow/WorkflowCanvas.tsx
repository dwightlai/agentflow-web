import { Minus, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { NodeRunStatus, WorkflowEdge, WorkflowNode } from "../demo-types";

type Props = {
  nodes: WorkflowNode[]; edges: WorkflowEdge[]; statuses: Record<string, NodeRunStatus>;
  selectedId?: string; onSelect: (id: string) => void; zoom: number; onZoom: (value: number) => void;
  disabled?: boolean;
};

export function WorkflowCanvas({ nodes, edges, statuses, selectedId, onSelect, zoom, onZoom, disabled }: Props) {
  const { t } = useTranslation("demo");
  return <div className="workflow-canvas-wrap">
    <div className="canvas-toolbar"><button className="icon-button" disabled={disabled} title={t("workflow.zoomOut")} onClick={() => onZoom(Math.max(.8, zoom - .1))}><Minus /></button><span>{Math.round(zoom * 100)}%</span><button className="icon-button" disabled={disabled} title={t("workflow.zoomIn")} onClick={() => onZoom(Math.min(1.2, zoom + .1))}><Plus /></button></div>
    <div className="workflow-demo-canvas"><div className="workflow-track" style={{ transform: `scale(${zoom})` }}>
      {nodes.map((node) => <div className="workflow-node-wrap" key={node.id}>
        <button disabled={disabled} data-testid="workflow-node" data-status={statuses[node.id] ?? "idle"} className={`workflow-node kind-${node.kind} is-${statuses[node.id] ?? "idle"} ${selectedId === node.id ? "is-selected" : ""}`} aria-label={t("workflow.nodeDetail",{name:node.title})} onClick={() => onSelect(node.id)}><small>{t(`nodeKinds.${node.kind}`)}</small><strong>{node.title}</strong><span>{node.description}</span></button>
        {edges.filter((edge) => edge.from === node.id).map((edge) => <span data-testid="workflow-edge" className="node-connector" key={`${edge.from}-${edge.to}`} title={`${edge.from} → ${edge.to}`}>→</span>)}
      </div>)}
    </div></div>
  </div>;
}
