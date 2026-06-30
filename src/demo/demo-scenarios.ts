import type { DemoScenario, WorkflowEdge, WorkflowNode } from "./demo-types";

const documents = [
  { id: "travel", name: "员工差旅管理办法.pdf", type: "PDF", size: "1.2 MB", pages: 12 },
  { id: "expense", name: "费用报销规范.docx", type: "DOCX", size: "680 KB", pages: 8 },
  { id: "leave", name: "员工休假制度.pdf", type: "PDF", size: "940 KB", pages: 10 }
];
const chunks = [
  { id: "c1", documentId: "travel", source: documents[0].name, page: 4, content: "国内出差住宿标准按城市等级执行，一线城市每晚不超过 600 元。", relevance: 96 },
  { id: "c2", documentId: "expense", source: documents[1].name, page: 2, content: "差旅报销须在返程后 10 个工作日内提交，并附有效票据。", relevance: 89 },
  { id: "c3", documentId: "travel", source: documents[0].name, page: 7, content: "超出标准的费用需由部门负责人审批并说明原因。", relevance: 82 }
];
const nodes: WorkflowNode[] = [
  { id: "start", kind: "start", title: "开始", description: "接收用户问题", input: "去上海出差，住宿标准是多少？", output: "标准化问题文本", elapsed: 8 },
  { id: "classify", kind: "classifier", title: "问题分类", description: "识别制度问题类型", input: "标准化问题文本", output: "分类：差旅制度", elapsed: 42 },
  { id: "retrieve", kind: "knowledge", title: "知识检索", description: "检索企业制度库", input: "差旅制度 + 用户问题", output: "3 条知识片段", elapsed: 96, topK: 3 },
  { id: "model", kind: "model", title: "大模型", description: "生成有引用的回答", input: "问题 + 3 条知识片段", output: "带来源的制度回答", elapsed: 184, temperature: 0.2 },
  { id: "condition", kind: "condition", title: "置信判断", description: "检查回答可信度", input: "回答 + 引用", output: "置信度 0.96，通过", elapsed: 17 },
  { id: "end", kind: "end", title: "结束", description: "返回最终答案", input: "可信回答", output: "会话消息已发送", elapsed: 5 }
];
const edges: WorkflowEdge[] = [
  { from: "start", to: "classify" }, { from: "classify", to: "retrieve" },
  { from: "retrieve", to: "model" }, { from: "model", to: "condition" },
  { from: "condition", to: "end" }
];

export const enterpriseScenario: DemoScenario = {
  id: "enterprise-policy", title: "企业制度问答助手", documents, chunks,
  questions: ["去上海出差，住宿标准是多少？", "差旅结束后多久需要报销？"],
  workflow: { nodes, edges },
  conversations: [
    { question: "去上海出差，住宿标准是多少？", answer: ["根据公司差旅制度，", "上海属于一线城市，", "住宿标准为每晚不超过 600 元。", "如确需超标，应提前获得部门负责人审批。"], citations: chunks.filter((item) => item.documentId === "travel") },
    { question: "那报销需要在多久内完成？", answer: ["请在返程后 10 个工作日内提交报销，", "并附上有效票据。"], citations: chunks.filter((item) => item.documentId === "expense") }
  ]
};

export const failureScenario: DemoScenario = {
  ...enterpriseScenario,
  id: "deterministic-failure",
  title: "故障恢复演练",
  failures: { parse: true, retrieval: true, workflowNodeId: "model", agent: true }
};

export const demoScenarios = [enterpriseScenario, failureScenario];
