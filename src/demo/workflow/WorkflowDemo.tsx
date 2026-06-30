import { useEffect, useRef, useState } from "react";
import { Play, Plus, RotateCcw, WandSparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { DemoScenario, NodeRunStatus, WorkflowEdge, WorkflowNode } from "../demo-types";
import { wait } from "../knowledge/knowledge-simulator";
import { RunTrace, type NodeRecord } from "./RunTrace";
import { WorkflowCanvas } from "./WorkflowCanvas";
import { addNodeToWorkflow, executionOrder, updateWorkflowNode, validateWorkflow } from "./workflow-model";

export function WorkflowDemo({ scenario, onStart, onComplete, onFail, onNext }: { scenario: DemoScenario; onStart: () => void; onComplete: () => void; onFail: () => void; onNext: () => void }) {
  const { t } = useTranslation("demo");
  const [nodes, setNodes] = useState<WorkflowNode[]>([]);
  const [edges, setEdges] = useState<WorkflowEdge[]>([]);
  const [selectedId, setSelectedId] = useState<string>();
  const [zoom, setZoom] = useState(1);
  const [result, setResult] = useState<"idle" | "success" | "failed">("idle");
  const [records, setRecords] = useState<Record<string, NodeRecord>>({});
  const [running, setRunning] = useState(false);
  const failedOnce = useRef(false);
  const runId = useRef(0);
  useEffect(() => () => { runId.current += 1; }, []);
  const statuses = Object.fromEntries(Object.entries(records).map(([id, record]) => [id, record.status])) as Record<string, NodeRunStatus>;
  const selected = nodes.find((node) => node.id === selectedId);

  function applyRecommended() { setNodes(scenario.workflow.nodes); setEdges(scenario.workflow.edges); setRecords({}); setResult("idle"); }
  function addNode(kind: WorkflowNode["kind"]) {
    const template = scenario.workflow.nodes.find((node) => node.kind === kind);
    if (!template) return;
    const next = addNodeToWorkflow(nodes, edges, kind, template);
    setNodes(next.nodes); setEdges(next.edges); setRecords({}); setResult("idle");
  }
  async function run() {
    if (running) return;
    onStart();
    if (!validateWorkflow(nodes, edges).valid) { setResult("failed"); onFail(); return; }
    const runToken = ++runId.current;
    setRunning(true); setResult("idle"); setRecords({});
    for (const nodeId of executionOrder(nodes, edges)) {
      if (runId.current !== runToken) return;
      const node = nodes.find((item) => item.id === nodeId)!;
      setSelectedId(nodeId);
      setRecords((value) => ({ ...value, [nodeId]: { status: "running", input: node.input, output: "", elapsed: 0, log: t("workflow.started",{name:node.title}) } }));
      await wait(70);
      if (runId.current !== runToken) return;
      if (scenario.failures?.workflowNodeId === nodeId && !failedOnce.current) {
        failedOnce.current = true;
        setRecords((value) => ({ ...value, [nodeId]: { status: "failed", input: node.input, output: t("workflow.noOutput"), elapsed: node.elapsed, log: t("workflow.serviceError") } }));
        setRunning(false); setResult("failed"); onFail(); return;
      }
      setRecords((value) => ({ ...value, [nodeId]: { status: "succeeded", input: node.input, output: node.output, elapsed: node.elapsed, log: t("workflow.finished",{name:node.title}) } }));
    }
    if (runId.current !== runToken) return;
    setRunning(false); setResult("success"); setSelectedId("retrieve"); onComplete();
  }

  return <div className="workflow-layout">
    <aside className="node-palette demo-panel"><h2>{t("workflow.nodes")}</h2>{scenario.workflow.nodes.map(({kind,title}) => <button className="palette-node" key={kind} aria-label={t("workflow.add",{name:title})} disabled={running || (kind === "start" && nodes.some((node) => node.kind === "start")) || (kind === "end" && nodes.some((node) => node.kind === "end"))} onClick={() => addNode(kind)}><Plus />{title}</button>)}<button className="button button-secondary" disabled={running} onClick={applyRecommended}><WandSparkles />{t("workflow.recommended")}</button></aside>
    <section className="workflow-main demo-panel">
      <div className="workflow-actions"><div><h2>{t("workflow.title")}</h2><p>{t("workflow.intro")}</p></div><button className="button" disabled={!nodes.length || running} onClick={run}><Play />{t("workflow.run")}</button><button className="icon-button" title={t("workflow.reset")} onClick={() => { runId.current += 1; setRunning(false); setNodes([]); setEdges([]); setRecords({}); setResult("idle"); }}><RotateCcw /></button></div>
      <WorkflowCanvas disabled={running} nodes={nodes} edges={edges} statuses={statuses} selectedId={selectedId} onSelect={setSelectedId} zoom={zoom} onZoom={setZoom} />
      {selected && <div className="node-properties"><h3>{t("workflow.properties")}</h3><label>{t("workflow.description")}<input disabled={running} aria-label={t("workflow.description")} value={selected.description} onChange={(event) => setNodes((value) => updateWorkflowNode(value, selected.id, { description: event.target.value }))} /></label>{selected.kind === "model" && <label>{t("workflow.temperature")}<input disabled={running} aria-label={t("workflow.temperature")} type="number" min="0" max="1" step=".1" value={selected.temperature ?? 0.2} onChange={(event) => setNodes((value) => updateWorkflowNode(value, selected.id, { temperature: Number(event.target.value) }))} /></label>}{selected.kind === "knowledge" && <label>{t("workflow.topK")}<input disabled={running} aria-label={t("workflow.topK")} type="number" min="1" max="10" value={selected.topK ?? 3} onChange={(event) => setNodes((value) => updateWorkflowNode(value, selected.id, { topK: Number(event.target.value) }))} /></label>}</div>}
      {result === "failed" && <div className="demo-error" role="alert">{records[scenario.failures?.workflowNodeId ?? ""]?.status === "failed" ? <><span>{t("workflow.failedNode",{name:nodes.find((node) => node.id === scenario.failures?.workflowNodeId)?.title})}</span><button onClick={run}>{t("workflow.retry")}</button></> : <><span>{t("workflow.invalid")}</span><button onClick={applyRecommended}>{t("workflow.recommended")}</button></>}</div>}
      {result === "success" && <div className="run-success" aria-live="polite"><strong>{t("workflow.success")}</strong><span>{t("workflow.nodeSuccess")}</span><button className="button" onClick={onNext}>{t("workflow.publish")}</button></div>}
    </section>
    {!!Object.keys(records).length && <RunTrace nodes={nodes} records={records} selectedId={selectedId} />}
  </div>;
}
