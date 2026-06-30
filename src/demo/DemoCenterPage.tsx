import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, Database, GitBranch, Lock, RotateCcw, Sparkles } from "lucide-react";
import { useStore } from "zustand";
import { AgentDemo } from "./agent/AgentDemo";
import { getDemoScenarios } from "./demo-scenarios";
import { demoStore, type DemoStore } from "./demo-store";
import type { DemoStage } from "./demo-types";
import { KnowledgeDemo } from "./knowledge/KnowledgeDemo";
import { WorkflowDemo } from "./workflow/WorkflowDemo";

export function DemoCenterPage({ store = demoStore }: { store?: DemoStore }) {
  const { t, i18n } = useTranslation("demo");
  const state = useStore(store);
  const demoScenarios = getDemoScenarios(t);
  const stages = [
    { id: "knowledge", icon: Database }, { id: "workflow", icon: GitBranch }, { id: "agent", icon: Sparkles }
  ] satisfies { id: DemoStage; icon: typeof Database }[];
  const [stage, setStage] = useState<DemoStage>(() => state.canOpen("agent") ? "agent" : state.canOpen("workflow") ? "workflow" : "knowledge");
  const scenario = demoScenarios.find((item) => item.id === state.scenarioId) ?? demoScenarios[0];
  const open = (next: DemoStage) => state.canOpen(next) && setStage(next);
  return <main className="demo-center">
    <header className="demo-intro section-inner"><div><p className="eyebrow">{t("center.eyebrow")}</p><h1>{t("center.title")}</h1><p>{t("center.intro")}</p></div><div className="scenario-control"><label htmlFor="scenario">{t("center.scenario")}</label><select id="scenario" value={scenario.id} onChange={(event) => { state.setScenario(event.target.value); setStage("knowledge"); }}>{demoScenarios.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select><button className="icon-button" title={t("center.reset")} onClick={() => { state.reset(); setStage("knowledge"); }}><RotateCcw /></button></div></header>
    <nav className="demo-stage-nav section-inner" aria-label={t("center.stageNav")}>{stages.map(({ id, icon: Icon }, index) => { const unlocked = state.canOpen(id); const complete = state.completed.includes(id); return <button key={id} className={stage === id ? "is-active" : ""} disabled={!unlocked} onClick={() => open(id)}><span>{complete ? <Check /> : unlocked ? <Icon /> : <Lock />}</span><b>0{index + 1} · {t(`stages.${id}.label`)}</b><small>{complete ? t("center.complete") : unlocked ? t(`stages.${id}.detail`) : t("center.locked")}</small></button>; })}</nav>
    <div className="demo-stage-content section-inner">{stage === "knowledge" && <KnowledgeDemo key={`${scenario.id}-${i18n.resolvedLanguage}`} scenario={scenario} onStart={() => state.startStage("knowledge")} onComplete={() => state.completeStage("knowledge")} onFail={() => state.failStage("knowledge")} onNext={() => open("workflow")} />}{stage === "workflow" && <WorkflowDemo key={`${scenario.id}-${i18n.resolvedLanguage}`} scenario={scenario} onStart={() => state.startStage("workflow")} onComplete={() => state.completeStage("workflow")} onFail={() => state.failStage("workflow")} onNext={() => open("agent")} />}{stage === "agent" && <AgentDemo key={`${scenario.id}-${i18n.resolvedLanguage}`} scenario={scenario} onStart={() => state.startStage("agent")} onComplete={() => state.completeStage("agent")} onReset={() => { state.reset(); setStage("knowledge"); }} />}</div>
  </main>;
}
