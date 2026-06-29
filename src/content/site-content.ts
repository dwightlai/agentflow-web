export type Capability = {
  slug: string;
  name: string;
  summary: string;
  proof: string;
  image: string;
  index: string;
};

export type Solution = {
  name: string;
  audience: string;
  summary: string;
  outcome: string;
  secondary?: boolean;
};

export const capabilities: Capability[] = [
  {
    slug: "knowledge",
    name: "企业知识库",
    summary: "将分散资料转化为可检索、可引用、可持续维护的 AI 资产。",
    proof: "混合检索 · 文档切片 · 来源追踪",
    image: "/media/knowledge.png",
    index: "01"
  },
  {
    slug: "workflow",
    name: "AI 工作流",
    summary: "可视化编排模型、知识与业务接口，让每一步执行都透明。",
    proof: "DAG 编排 · 版本发布 · 节点追踪",
    image: "/media/workflow-designer.png",
    index: "02"
  },
  {
    slug: "agents",
    name: "业务智能体",
    summary: "将平台资产发布为面向员工、客户和业务系统的 AI 应用。",
    proof: "多轮会话 · 知识引用 · 工具调用",
    image: "/media/chat-conversation.png",
    index: "03"
  },
  {
    slug: "models",
    name: "模型管理",
    summary: "统一接入与调度多种模型，按业务要求管理参数、成本与配额。",
    proof: "多模型路由 · 配额策略 · 调用观测",
    image: "/media/dashboard.png",
    index: "04"
  },
  {
    slug: "connectors",
    name: "连接器与 API",
    summary: "连接企业数据和业务系统，通过开放接口嵌入现有应用。",
    proof: "连接器 · OpenAPI · Java Client",
    image: "/media/dashboard.png",
    index: "05"
  },
  {
    slug: "governance",
    name: "治理与审计",
    summary: "以租户、角色和资产权限控制使用边界，保留完整操作轨迹。",
    proof: "分级授权 · 审计日志 · 数据隔离",
    image: "/media/dashboard.png",
    index: "06"
  },
  {
    slug: "operations",
    name: "运行监控",
    summary: "持续掌握应用运行质量、调用链路和资源使用情况。",
    proof: "运行日志 · 指标看板 · 异常定位",
    image: "/media/dashboard.png",
    index: "07"
  }
];

export const solutions: Solution[] = [
  {
    name: "企业知识问答",
    audience: "面向全员",
    summary: "让制度、手册与项目资料成为有出处、可追溯的即时答案。",
    outcome: "缩短查找时间，减少重复咨询"
  },
  {
    name: "业务流程自动化",
    audience: "面向业务团队",
    summary: "把分类、检索、生成与系统操作编排为可复用的智能流程。",
    outcome: "统一执行标准，保留完整过程"
  },
  {
    name: "业务系统 AI 增强",
    audience: "面向产品与研发",
    summary: "通过开放 API 将 AI 能力嵌入客服、办公和核心业务系统。",
    outcome: "复用平台资产，避免重复建设"
  },
  {
    name: "集团多租户运营",
    audience: "面向平台运营者",
    summary: "统一基础设施，同时为组织提供独立资产、权限和配额边界。",
    outcome: "集中治理，分级运营"
  },
  {
    name: "档案智能编研",
    audience: "行业案例",
    summary: "辅助档案素材检索、来源核验与编研初稿生成，保留人工审核。",
    outcome: "以平台通用能力支撑专业场景",
    secondary: true
  }
];

export const technologyGroups = [
  {
    label: "体验层",
    items: ["React / Vite", "响应式 Web", "前端嵌入"]
  },
  {
    label: "服务层",
    items: ["Java / Spring", "工作流引擎", "模型适配"]
  },
  {
    label: "数据层",
    items: ["PostgreSQL / 达梦", "向量检索", "对象存储"]
  },
  {
    label: "集成层",
    items: ["OpenAPI", "Java Client", "业务连接器"]
  }
];
