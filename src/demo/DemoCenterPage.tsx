import { useState } from "react";
import { Check, Database, GitBranch, Lock, RotateCcw, Sparkles } from "lucide-react";
import { useStore } from "zustand";
import { AgentDemo } from "./agent/AgentDemo";
import { demoScenarios } from "./demo-scenarios";
import { demoStore, type DemoStore } from "./demo-store";
import type { DemoStage } from "./demo-types";
import { KnowledgeDemo } from "./knowledge/KnowledgeDemo";
import { WorkflowDemo } from "./workflow/WorkflowDemo";

const stages = [
  { id: "knowledge", label: "知识库", detail: "解析与检索", icon: Database },
  { id: "workflow", label: "工作流", detail: "编排与调试", icon: GitBranch },
  { id: "agent", label: "智能体", detail: "对话与发布", icon: Sparkles }
] satisfies { id: DemoStage; label: string; detail: string; icon: typeof Database }[];

export function DemoCenterPage({ store = demoStore }: { store?: DemoStore }) {
  const state = useStore(store);
  const [stage, setStage] = useState<DemoStage>(() => state.canOpen("agent") ? "agent" : state.canOpen("workflow") ? "workflow" : "knowledge");
  const scenario = demoScenarios.find((item) => item.id === state.scenarioId) ?? demoScenarios[0];
  const open = (next: DemoStage) => state.canOpen(next) && setStage(next);
  return <main className="demo-center">
    <header className="demo-intro section-inner"><div><p className="eyebrow">Agent Flow 交互演示</p><h1>从资料到业务智能体</h1><p>用一套企业制度场景，完成知识构建、流程编排和智能体发布。</p></div><div className="scenario-control"><label htmlFor="scenario">演示场景</label><select id="scenario" value={scenario.id} onChange={(event) => { state.setScenario(event.target.value); setStage("knowledge"); }}>{demoScenarios.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select><button className="icon-button" title="重置完整演示" onClick={() => { state.reset(); setStage("knowledge"); }}><RotateCcw /></button></div></header>
    <nav className="demo-stage-nav section-inner" aria-label="演示阶段">{stages.map(({ id, label, detail, icon: Icon }, index) => { const unlocked = state.canOpen(id); const complete = state.completed.includes(id); return <button key={id} className={stage === id ? "is-active" : ""} disabled={!unlocked} onClick={() => open(id)}><span>{complete ? <Check /> : unlocked ? <Icon /> : <Lock />}</span><b>0{index + 1} · {label}</b><small>{complete ? "已完成" : unlocked ? detail : "完成上一阶段后解锁"}</small></button>; })}</nav>
    <div className="demo-stage-content section-inner">{stage === "knowledge" && <KnowledgeDemo key={scenario.id} scenario={scenario} onStart={() => state.startStage("knowledge")} onComplete={() => state.completeStage("knowledge")} onFail={() => state.failStage("knowledge")} onNext={() => open("workflow")} />}{stage === "workflow" && <WorkflowDemo key={scenario.id} scenario={scenario} onStart={() => state.startStage("workflow")} onComplete={() => state.completeStage("workflow")} onFail={() => state.failStage("workflow")} onNext={() => open("agent")} />}{stage === "agent" && <AgentDemo key={scenario.id} scenario={scenario} onStart={() => state.startStage("agent")} onComplete={() => state.completeStage("agent")} onReset={() => { state.reset(); setStage("knowledge"); }} />}</div>
  </main>;
}
