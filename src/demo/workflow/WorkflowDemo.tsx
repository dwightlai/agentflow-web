import { useEffect, useRef, useState } from "react";
import { Play, Plus, RotateCcw, WandSparkles } from "lucide-react";
import type { DemoScenario, NodeRunStatus, WorkflowEdge, WorkflowNode } from "../demo-types";
import { wait } from "../knowledge/knowledge-simulator";
import { RunTrace, type NodeRecord } from "./RunTrace";
import { WorkflowCanvas } from "./WorkflowCanvas";
import { addNodeToWorkflow, executionOrder, updateWorkflowNode, validateWorkflow } from "./workflow-model";

export function WorkflowDemo({ scenario, onStart, onComplete, onFail, onNext }: { scenario: DemoScenario; onStart: () => void; onComplete: () => void; onFail: () => void; onNext: () => void }) {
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
    const next = addNodeToWorkflow(nodes, edges, kind);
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
      setRecords((value) => ({ ...value, [nodeId]: { status: "running", input: node.input, output: "", elapsed: 0, log: `${node.title}开始执行` } }));
      await wait(70);
      if (runId.current !== runToken) return;
      if (scenario.failures?.workflowNodeId === nodeId && !failedOnce.current) {
        failedOnce.current = true;
        setRecords((value) => ({ ...value, [nodeId]: { status: "failed", input: node.input, output: "无输出", elapsed: node.elapsed, log: "模拟模型服务暂时不可用" } }));
        setRunning(false); setResult("failed"); onFail(); return;
      }
      setRecords((value) => ({ ...value, [nodeId]: { status: "succeeded", input: node.input, output: node.output, elapsed: node.elapsed, log: `${node.title}执行完成` } }));
    }
    if (runId.current !== runToken) return;
    setRunning(false); setResult("success"); setSelectedId("retrieve"); onComplete();
  }

  return <div className="workflow-layout">
    <aside className="node-palette demo-panel"><h2>节点</h2>{([
      ["start", "开始"], ["classifier", "问题分类"], ["knowledge", "知识检索"],
      ["model", "大模型"], ["condition", "条件判断"], ["end", "结束"]
    ] as const).map(([kind, label]) => <button className="palette-node" key={kind} aria-label={`添加${label}节点`} disabled={running || (kind === "start" && nodes.some((node) => node.kind === "start")) || (kind === "end" && nodes.some((node) => node.kind === "end"))} onClick={() => addNode(kind)}><Plus />{label}</button>)}<button className="button button-secondary" disabled={running} onClick={applyRecommended}><WandSparkles />应用推荐流程</button></aside>
    <section className="workflow-main demo-panel">
      <div className="workflow-actions"><div><h2>制度问答工作流</h2><p>编排问题分类、知识检索与答案生成。</p></div><button className="button" disabled={!nodes.length || running} onClick={run}><Play />运行调试</button><button className="icon-button" title="重置工作流" onClick={() => { runId.current += 1; setRunning(false); setNodes([]); setEdges([]); setRecords({}); setResult("idle"); }}><RotateCcw /></button></div>
      <WorkflowCanvas disabled={running} nodes={nodes} edges={edges} statuses={statuses} selectedId={selectedId} onSelect={setSelectedId} zoom={zoom} onZoom={setZoom} />
      {selected && <div className="node-properties"><h3>节点参数</h3><label>节点说明<input disabled={running} aria-label="节点说明" value={selected.description} onChange={(event) => setNodes((value) => updateWorkflowNode(value, selected.id, { description: event.target.value }))} /></label>{selected.kind === "model" && <label>模型温度<input disabled={running} aria-label="模型温度" type="number" min="0" max="1" step=".1" value={selected.temperature ?? 0.2} onChange={(event) => setNodes((value) => updateWorkflowNode(value, selected.id, { temperature: Number(event.target.value) }))} /></label>}{selected.kind === "knowledge" && <label>召回数量<input disabled={running} aria-label="召回数量" type="number" min="1" max="10" value={selected.topK ?? 3} onChange={(event) => setNodes((value) => updateWorkflowNode(value, selected.id, { topK: Number(event.target.value) }))} /></label>}</div>}
      {result === "failed" && <div className="demo-error" role="alert">{records[scenario.failures?.workflowNodeId ?? ""]?.status === "failed" ? <><span>{nodes.find((node) => node.id === scenario.failures?.workflowNodeId)?.title}节点运行失败</span><button onClick={run}>重新运行</button></> : <><span>流程连通性校验失败</span><button onClick={applyRecommended}>应用推荐流程</button></>}</div>}
      {result === "success" && <div className="run-success" aria-live="polite"><strong>运行成功</strong><span>6/6 节点成功</span><button className="button" onClick={onNext}>发布为智能体</button></div>}
    </section>
    {!!Object.keys(records).length && <RunTrace nodes={nodes} records={records} selectedId={selectedId} />}
  </div>;
}
