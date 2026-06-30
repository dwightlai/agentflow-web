import type { TFunction } from "i18next";
import zhDemo from "../i18n/locales/zh/demo.json";
import type { DemoScenario } from "./demo-types";

type ScenarioResource = typeof zhDemo.scenario;

function buildScenario(data: ScenarioResource): DemoScenario {
  const chunks = data.chunks;
  return {
    id: "enterprise-policy",
    title: data.title,
    documents: data.documents,
    chunks,
    questions: data.questions,
    workflow: {
      nodes: data.nodes as DemoScenario["workflow"]["nodes"],
      edges: [
        { from: "start", to: "classify" }, { from: "classify", to: "retrieve" },
        { from: "retrieve", to: "model" }, { from: "model", to: "condition" },
        { from: "condition", to: "end" }
      ]
    },
    conversations: data.conversations.map((item) => ({
      question: item.question,
      answer: item.answer,
      citations: chunks.filter((chunk) => item.citationIds.includes(chunk.id))
    }))
  };
}

export function getDemoScenarios(t: TFunction<"demo">): DemoScenario[] {
  const data = t("scenario", { returnObjects: true }) as unknown as ScenarioResource;
  const enterprise = buildScenario(data);
  return [
    enterprise,
    { ...enterprise, id: "deterministic-failure", title: data.failureTitle, failures: { parse: true, retrieval: true, workflowNodeId: "model", agent: true } }
  ];
}

export const enterpriseScenario = buildScenario(zhDemo.scenario);
export const failureScenario: DemoScenario = {
  ...enterpriseScenario,
  id: "deterministic-failure",
  title: zhDemo.scenario.failureTitle,
  failures: { parse: true, retrieval: true, workflowNodeId: "model", agent: true }
};
export const demoScenarios = [enterpriseScenario, failureScenario];
