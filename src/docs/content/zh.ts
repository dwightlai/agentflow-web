import { VERIFIED_AT } from "./docs-catalog";
import type { DocArticle, DocBlock, DocSection, DocsCollection, DocsCollectionId } from "./docs-types";

const p = (text: string): DocBlock => ({ type: "paragraph", text });
const list = (...items: string[]): DocBlock => ({ type: "list", items });
const steps = (...items: Array<[string, string]>): DocBlock => ({
  type: "steps",
  items: items.map(([title, text]) => ({ title, text }))
});
const table = (columns: string[], rows: string[][]): DocBlock => ({ type: "table", columns, rows });
const code = (language: string, value: string, label?: string): DocBlock => ({ type: "code", language, code: value, label });
const note = (title: string, text: string, tone: "info" | "note" | "warning" = "note"): DocBlock => ({ type: "callout", tone, title, text });
const image = (src: string, alt: string, caption: string): DocBlock => ({ type: "image", src, alt, caption });
const section = (id: string, title: string, ...blocks: DocBlock[]): DocSection => ({ id, title, blocks });

function article(
  collectionId: DocsCollectionId,
  slug: string,
  title: string,
  summary: string,
  audience: string,
  keywords: string[],
  sourceLabels: string[],
  sections: DocSection[]
): DocArticle {
  return { collectionId, slug, title, summary, audience, keywords, verifiedAt: VERIFIED_AT, sourceLabels, sections };
}

const userGuide: DocsCollection = {
  id: "user-guide",
  title: "使用文档",
  description: "从基础配置到应用发布，了解 AGI Flow 的完整操作路径。",
  articles: [
    article("user-guide", "quick-start", "平台概览与快速开始", "认识平台核心资产，并完成首次登录后的基础准备。", "业务用户、平台管理员", ["快速开始", "工作台", "登录"], ["操作手册", "管理端源码"], [
      section("platform-overview", "平台解决什么问题",
        p("AGI Flow 是企业 AI 应用的构建与运营平台。它把模型、知识库、Prompt、工作流、智能体和治理能力放在同一管理平面中，使团队能够从可复用资产出发交付业务应用。"),
        table(["资产", "作用", "典型产出"], [["模型", "统一配置对话与嵌入能力", "模型调用入口"], ["知识库", "处理企业资料并提供检索", "可引用知识片段"], ["工作流", "编排模型、知识和业务接口", "可发布执行流程"], ["智能体", "面向最终用户封装能力", "多轮对话应用"]])
      ),
      section("first-run", "首次使用建议顺序",
        steps(["接入模型", "分别配置对话模型和嵌入模型，并完成连通性验证。"], ["准备知识", "创建知识库、导入少量资料并通过检索验证确认效果。"], ["编排流程", "创建开始、知识检索、大模型和结束节点，保存草稿并调试。"], ["发布应用", "发布工作流后创建智能体，在对话入口验证最终体验。"]),
        image("/media/docs/dashboard.png", "AGI Flow 工作台", "工作台汇总核心资产、运行状态和快捷入口。"),
        note("演示环境", "公开演示应使用管理员提供的受限账号，不在网站文档中暴露默认密码。", "warning")
      )
    ]),
    article("user-guide", "model-configuration", "模型配置", "接入对话模型和嵌入模型，为工作流与知识库提供基础能力。", "平台管理员、AI 应用搭建者", ["模型", "OpenAI", "Ollama", "Embedding"], ["操作手册", "ModelProviderController", "模型客户端源码"], [
      section("model-roles", "模型用途与协议",
        p("对话模型负责生成回答和结构化内容，嵌入模型负责把文本转换为向量。当前对话调用使用 OpenAI 兼容协议；嵌入调用支持 OpenAI 兼容接口以及 Ollama 原生接口。"),
        table(["用途", "关键配置", "被谁使用"], [["对话", "Base URL、API Key、模型名", "大模型节点、智能体"], ["嵌入", "协议、模型名、向量维度", "知识入库、向量检索"]])
      ),
      section("configure-model", "配置与验证",
        steps(["新增供应商", "填写名称、用途、模型类型、服务地址和模型名称。"], ["保存密钥", "API Key 只在服务端保存，前端列表不会回显完整密钥。"], ["启用配置", "确认状态为启用，工作流和知识库选择器才会显示该模型。"], ["验证调用", "先使用小请求验证网络、模型名、额度和响应格式，再用于正式流程。"]),
        image("/media/docs/models.png", "模型配置列表", "模型配置统一维护服务地址、用途和启用状态。"),
        note("向量维度必须一致", "知识库配置的维度必须与嵌入模型实际输出一致，否则外部向量表或索引无法写入。", "warning")
      )
    ]),
    article("user-guide", "knowledge-base", "知识库与检索验证", "将文档和结构化资料转为可检索、可引用的企业知识资产。", "知识运营人员、AI 应用搭建者", ["知识库", "RAG", "切片", "混合检索"], ["操作手册", "KnowledgeBaseController", "知识分块源码"], [
      section("create-knowledge-base", "创建知识库",
        steps(["设置基本信息", "填写名称、描述和归属组织。"], ["选择嵌入模型", "选择已启用的嵌入模型，并确认向量维度。"], ["选择向量存储", "小规模可以使用内置存储；外部环境可选择 Elasticsearch、Milvus 或 Pgvector。"], ["设置检索", "选择关键词、向量或混合检索，并设置 topK 与阈值。"]),
        image("/media/docs/knowledge.png", "知识库管理界面", "知识库页面集中管理资料、切片和检索配置。")
      ),
      section("ingest-and-verify", "导入、分块与验证",
        p("平台支持 TXT、Markdown、CSV、HTML、PDF、Word、PowerPoint 和 Excel 等常见格式。文档先提取文本，再根据结构化、段落、句子、符号或语义策略生成知识切片。"),
        steps(["小批量导入", "先导入具有代表性的少量资料，避免错误配置造成大批量无效向量。"], ["预览切片", "检查标题路径、正文边界和表格行是否保留业务语义。"], ["执行检索测试", "使用真实业务问法验证召回内容、相似度与来源。"], ["调整策略", "根据漏召回或噪声修改切片大小、重叠、检索模式和阈值。"]),
        note("检索是生成的上游", "如果检索结果错误，调整 Prompt 通常无法根治问题；应先修正资料、切片和召回配置。", "info")
      ),
      section("retrieval-modes", "检索模式",
        table(["模式", "适用情况", "特点"], [["关键词", "编号、专名、精确条款", "不依赖向量，语义泛化弱"], ["向量", "自然语言同义表达", "依赖嵌入模型和向量存储"], ["混合", "通用企业问答", "合并关键词与向量结果并重排"]])
      )
    ]),
    article("user-guide", "workflow-building", "工作流创建、调试与发布", "用可视化 DAG 编排模型、知识检索、判断和外部接口调用。", "业务编排人员、研发人员", ["工作流", "DAG", "发布", "调试"], ["操作手册", "WorkflowController", "WorkflowApplicationService"], [
      section("build-a-workflow", "创建与编排",
        p("工作流从一个开始节点接收输入，经由知识、大模型、判断、模板或 HTTP 节点处理，最终由结束节点整理输出。画布上的连线决定执行路径。"),
        steps(["创建空白流程", "设置名称和说明后进入设计器。"], ["添加节点", "从节点库添加开始、知识库、大模型和结束节点。"], ["配置变量", "在后续节点中引用开始输入或前序节点输出。"], ["完成连线", "保证所有必要节点可从开始节点到达。"], ["保存草稿", "草稿可以反复编辑，不会替换当前已发布版本。"]),
        image("/media/docs/workflow-designer.png", "工作流设计器", "设计器同时呈现节点关系、属性配置和调试入口。")
      ),
      section("debug-and-publish", "调试与发布",
        code("json", "{\n  \"question\": \"公司的退款政策是什么？\"\n}", "调试输入"),
        p("调试运行后应逐节点检查输入、输出、耗时和错误。发布时系统执行完整 DAG 校验，要求一个开始节点、至少一个结束节点、合法连线且不存在环。"),
        note("发布版本", "发布会把当前草稿标记为已发布并更新工作流当前版本。归档不会删除历史版本和执行记录。", "info")
      ),
      section("common-failures", "常见失败定位",
        table(["现象", "检查项"], [["模型下拉为空", "是否存在已启用的对话模型"], ["知识库不可选", "知识库状态、组织归属与资产授权"], ["发布失败", "开始/结束节点、无效连线、环路"], ["HTTP 节点失败", "URL、Header、Body、超时和返回状态"]])
      )
    ]),
    article("user-guide", "agents", "智能体与多轮对话", "把已发布工作流或模型能力封装为面向用户的对话应用。", "应用运营人员、业务用户", ["智能体", "Bot", "对话", "会话"], ["操作手册", "BotController", "ChatController"], [
      section("agent-modes", "两种应用方式",
        table(["方式", "适用场景", "配置重点"], [["绑定工作流", "需要检索、分流、HTTP 调用的复杂应用", "选择已发布工作流"], ["直连模型", "简单问答和快速验证", "选择模型，可绑定多个知识库"]]),
        p("智能体还可以配置系统提示词、开场白、头像、启用状态和归属组织。归属组织决定后续资产授权管理边界。")
      ),
      section("create-and-run", "创建并验证",
        steps(["创建智能体", "填写名称、描述、开场白和系统提示词。"], ["选择运行方式", "绑定已发布工作流，或选择对话模型和知识库。"], ["启用", "保存并设为启用后，进入对话入口。"], ["验证多轮会话", "连续提问，检查回答、引用、会话历史和执行详情。"]),
        image("/media/docs/bots.png", "智能体列表", "智能体列表用于配置、启停和进入对话。"),
        note("复杂逻辑使用工作流", "直连模式适合简单问答；需要条件分支、工具调用或可观察执行链时应绑定工作流。")
      )
    ]),
    article("user-guide", "operations", "运行监控与故障定位", "查看工作流运行、节点轨迹和错误上下文。", "平台运营人员、研发支持", ["运行监控", "节点日志", "故障"], ["操作手册", "WorkflowRunController", "工作流执行源码"], [
      section("run-records", "运行记录包含什么",
        p("每次工作流执行都会记录工作流输入、最终输出、状态、错误以及节点级开始结束时间。运行状态包括运行中、等待确认、成功和失败。"),
        image("/media/docs/workflow-runs.png", "运行监控列表", "运行监控帮助运营人员从整体记录下钻到失败节点。")
      ),
      section("diagnose", "按执行链排查",
        steps(["确认整体状态", "先判断请求是否进入系统，以及失败发生在运行前还是执行中。"], ["定位首个失败节点", "从节点轨迹中找到第一个失败或异常耗时节点。"], ["核对节点输入", "确认变量是否存在、类型是否正确、模板是否已渲染。"], ["检查外部依赖", "模型、向量库和 HTTP 服务的网络、凭证、额度与状态。"], ["重新调试", "修复草稿后重新运行，确认问题没有被后续节点掩盖。"]),
        table(["状态", "含义"], [["RUNNING", "正在执行"], ["WAITING_CONFIRM", "等待外部确认后恢复"], ["SUCCEEDED", "执行完成"], ["FAILED", "执行失败，查看错误和节点轨迹"]])
      )
    ]),
    article("user-guide", "prompts", "Prompt 与可复用模板", "集中维护提示词，并在多个工作流中复用统一表达。", "Prompt 设计人员、流程搭建者", ["Prompt", "模板", "变量"], ["操作手册", "PromptTemplateController"], [
      section("prompt-assets", "Prompt 作为平台资产",
        p("Prompt 模板将角色说明、任务要求、输出格式和变量占位符集中维护，避免每个工作流重复录入同一套提示词。"),
        list("使用清晰的任务边界和输出格式", "为变量定义可理解的名称", "避免在模板中写入密钥或个人敏感信息", "修改后用代表性输入回归验证")
      ),
      section("use-in-workflow", "在工作流中使用",
        steps(["创建模板", "填写名称、编码、内容和说明。"], ["定义变量", "在模板中使用工作流上下文可提供的变量。"], ["添加 Prompt 节点", "选择模板或填写模板内容，并映射变量。"], ["检查渲染结果", "调试时查看节点输出，确认占位符均被替换。"]),
        note("Prompt 不替代检索治理", "提示词可以约束模型表达，但不能弥补错误知识、缺失权限或无效工作流输入。", "warning")
      )
    ]),
    article("user-guide", "identity-and-roles", "租户、组织、用户与角色", "建立管理边界和登录身份，为资产治理提供基础。", "平台管理员、租户管理员", ["租户", "组织", "用户", "角色"], ["操作手册", "AuthAdminController", "身份服务源码"], [
      section("identity-model", "身份层级",
        table(["对象", "作用"], [["租户", "业务数据的最高隔离边界"], ["组织/部门", "表达单位层级与资产归属"], ["用户", "登录身份及组织关系"], ["角色", "控制平台管理入口和操作权限"]]),
        p("平台管理和业务资产访问是两套相关但不同的边界：角色控制管理能力，资产授权控制具体工作流、知识库、模型和智能体的使用范围。")
      ),
      section("admin-sequence", "管理员配置顺序",
        steps(["创建租户", "设置租户编码、名称和状态。"], ["建立组织树", "按单位和部门建立父子关系。"], ["创建角色", "分配菜单或管理权限。"], ["创建用户", "关联租户、组织和角色，并通过安全渠道交付初始凭证。"]),
        image("/media/docs/system-users.png", "用户管理界面", "用户管理维护身份、组织归属和状态。")
      )
    ]),
    article("user-guide", "governance", "资产授权、第三方应用与审计", "控制核心 AI 资产的使用范围，并为系统集成保留记录。", "平台管理员、安全与审计人员", ["资产授权", "第三方应用", "审计"], ["操作手册", "AssetGrantController", "IntegrationAppController", "审计服务源码"], [
      section("asset-access", "资产访问边界",
        p("当前资产授权覆盖智能体、知识库、工作流和模型供应商。授权以单位和部门为范围，可包含下级组织；资产归属单位负责管理授权。"),
        image("/media/docs/asset-grants.png", "资产授权界面", "资产授权把平台资产开放给指定单位或部门使用。"),
        note("不要把角色与资产授权混为一谈", "当前业务资产授权主要按单位和部门判断，并非按角色直接授予每个资产。", "warning")
      ),
      section("integration-and-audit", "第三方应用与审计",
        steps(["注册应用", "创建 App Code，并生成只显示一次的 API Key。"], ["配置范围", "限制租户、组织和可访问资产。"], ["安全交付", "密钥仅保存在调用方服务端，不写入网页或客户端包。"], ["查看审计", "按应用、用户、事件和结果检查关键访问记录。"]),
        p("审计由不同业务模块显式记录，并不是对所有请求自动进行完整拦截式审计。生产接入仍应在网关和日志平台补充统一访问记录。")
      )
    ]),
    article("user-guide", "knowledge-agent-tutorial", "搭建知识库问答智能体", "从模型和资料开始，完成一个带来源引用的问答应用。", "首次使用者、演示人员", ["教程", "知识问答", "RAG"], ["操作手册", "管理端实现"], [
      section("prepare-assets", "准备基础资产",
        steps(["配置两个模型用途", "准备一个对话模型和一个嵌入模型。"], ["创建知识库", "选择嵌入模型、向量存储和混合检索。"], ["导入代表资料", "先上传少量制度、手册或 FAQ。"], ["验证召回", "用真实问题确认返回切片和来源正确。"])
      ),
      section("compose-and-publish", "编排并发布",
        steps(["创建工作流", "使用开始 → 知识检索 → 大模型 → 结束。"], ["编写模型消息", "要求模型仅根据检索上下文回答，并保留来源。"], ["调试", "检查检索节点输出是否进入模型节点。"], ["发布并创建智能体", "绑定已发布工作流，设置开场白后启用。"], ["验收", "验证命中问题、未命中问题、多轮追问和引用来源。"]),
        code("text", "请仅根据提供的知识上下文回答。若上下文不足，请明确说明无法确认，并保留引用来源。", "推荐约束"),
        note("从小数据集开始", "先用可人工核对的资料完成闭环，再逐步扩大知识范围，更容易定位质量问题。", "info")
      )
    ]),
    article("user-guide", "research-extension", "扩展场景：智能编研", "使用平台通用能力支持长文档和专题成果生成。", "行业实施人员、内容审核人员", ["扩展场景", "智能编研", "DOCX"], ["操作手册", "ResearchController", "GenerationTemplateController"], [
      section("scenario-position", "场景定位",
        p("智能编研是基于知识库、模板和工作流组合出的行业演示场景，不是 AGI Flow 的核心定位。它展示了平台如何把资料检索、章节任务、模型生成、人工审核和成果导出连接起来。"),
        table(["组成", "作用"], [["编研模板", "定义变量、章节和写作指令"], ["知识库/数据集", "提供内部资料与引用来源"], ["工作流", "执行检索、生成和结构化处理"], ["DOCX 输出", "将审核后的结构化内容渲染为成果"]])
      ),
      section("review-boundary", "使用与审核边界",
        steps(["选择模板与资料", "确认主题、受众、知识范围和章节结构。"], ["提交任务", "系统按章节运行绑定工作流。"], ["检查引用", "核对来源、时间、名称和事实是否与原始材料一致。"], ["人工定稿", "对模型生成内容进行编辑、审签后再导出。"]),
        note("必须人工审核", "生成内容是辅助初稿，不能替代专业人员对事实、引用和发布责任的审核。", "warning")
      )
    ])
  ]
};

const technical: DocsCollection = {
  id: "technical",
  title: "技术文档",
  description: "理解当前源码的架构、运行机制、数据边界和扩展方式。",
  articles: [
    article("technical", "architecture", "系统定位与总体架构", "了解模块化单体、前端应用和外部依赖之间的关系。", "架构师、研发与实施人员", ["架构", "模块化单体", "部署"], ["技术手册", "application.yml", "SpaWebConfig"], [
      section("system-shape", "系统形态",
        p("AGI Flow 当前采用模块化单体后端：工作流、知识库、模型、智能体、治理和开放集成都运行在一个 Spring Boot 进程中，并通过领域包和 Store 接口保持边界。管理端与 Chat 端是独立 React SPA。"),
        table(["层级", "主要职责"], [["体验层", "管理端、Chat 端、嵌入式入口"], ["接口层", "管理 API、开放 API、SSE"], ["领域层", "工作流、知识库、模型、Bot、治理"], ["基础设施", "PostgreSQL、向量存储、模型 API、可选 Nacos"]])
      ),
      section("deployment-units", "部署单元",
        p("默认数据库部署使用 PostgreSQL。standalone Profile 可让 Spring Boot 从 ./web 提供管理端静态文件，并可从 ./web/chat 提供 Chat 端；当前打包脚本默认只复制管理端，因此 Chat 端需要额外构建和放置。"),
        note("Docker Compose 边界", "仓库中的 Compose 目前只启动 PostgreSQL 16 和 Nacos 基础设施，不包含应用服务本身。", "warning")
      )
    ]),
    article("technical", "technology-stack", "技术栈与工程结构", "查看当前源码锁定的后端、前端和交付技术。", "研发人员", ["Java 17", "Spring Boot", "React", "Vite"], ["server/pom.xml", "web/package.json"], [
      section("backend-stack", "后端技术",
        table(["类别", "当前实现"], [["运行时", "Java 17"], ["核心框架", "Spring Boot 3.3.5"], ["持久层", "MyBatis-Plus 3.5.9"], ["数据库迁移", "Flyway"], ["文档解析", "Tika 2.9.2、POI 5.2.5"], ["API", "Spring MVC、SpringDoc 2.6.0"], ["集成", "Spring Cloud 2023.0.4、OpenFeign、可选 Nacos"]])
      ),
      section("frontend-stack", "前端技术",
        table(["类别", "当前实现"], [["语言", "TypeScript 5.6 声明范围"], ["UI", "React 18.3、Ant Design"], ["构建", "Vite 5.4"], ["状态", "React Query、Zustand"], ["测试", "Vitest"]]),
        p("web 工作区包含管理端、Chat 端、工作流 Schema、SDK 以及 React/Vue/Web Component 设计器包。")
      )
    ]),
    article("technical", "domain-boundaries", "模块化单体与领域边界", "理解领域服务、Store 和持久化适配的协作方式。", "后端研发、二次开发人员", ["领域", "Store", "MyBatis"], ["技术手册", "StoreConfig"], [
      section("domain-packages", "领域分包",
        p("源码按 workflow、knowledge、model、bot、chat、auth、asset、connector、generation 和 system 等领域组织。控制器负责协议转换，应用服务实现业务规则，Store 隔离持久化细节。"),
        list("控制器不直接拼接数据库 SQL", "领域对象不依赖前端结构", "外部系统通过客户端或适配器接入", "跨领域调用保持明确服务边界")
      ),
      section("store-selection", "Store 选择",
        p("StoreConfig 根据对应 Mapper 是否存在选择 MyBatis Store，否则各领域可独立回退到内存实现。它不是一个统一命名的 persistence Profile。local 是实际常用的内存运行配置；默认、standalone 和 dameng 使用数据库。"),
        note("内存模式", "内存 Store 适合开发和测试，进程重启后数据丢失，不应作为生产持久化方案。", "warning")
      )
    ]),
    article("technical", "workflow-engine", "工作流版本与 DAG 执行引擎", "理解草稿、发布校验、执行路径和节点记录。", "后端研发、流程平台研发", ["DAG", "版本", "执行引擎"], ["WorkflowApplicationService", "WorkflowExecutionService", "DagValidator"], [
      section("version-lifecycle", "版本生命周期",
        p("工作流创建时生成草稿版本。草稿保存允许不完整结构，发布时执行完整 DAG 校验，并将该版本标记为 PUBLISHED，同时更新工作流 currentVersionId。版本状态包括 DRAFT、PUBLISHED 和 DISABLED。"),
        table(["阶段", "校验与行为"], [["草稿", "允许持续编辑和局部配置"], ["发布", "校验开始节点、结束节点、连线和无环"], ["执行", "解析当前已发布版本并创建执行记录"], ["归档", "隐藏常规使用入口但保留版本和记录"]])
      ),
      section("execution-loop", "执行过程",
        p("引擎从 START 开始执行节点，把节点输出写入上下文，并根据节点结果选择一个后继边。到达 END 后形成最终输出；每个节点记录状态、输入、输出和时间。"),
        note("确认恢复边界", "等待确认的执行会记录版本 ID，但当前恢复实现会重新读取工作流当前发布版本；长时间确认流程需关注期间重新发布造成的版本变化。", "warning")
      )
    ]),
    article("technical", "workflow-nodes", "工作流节点与变量传递", "查看当前引擎支持的 11 类节点和上下文机制。", "流程研发、应用搭建者", ["节点", "变量", "模板"], ["WorkflowNodeType", "节点执行器源码"], [
      section("node-types", "当前节点类型",
        table(["类别", "节点"], [["流程", "START、END、CONDITION、LOOP"], ["AI", "LLM、QUESTION_CLASSIFIER、KNOWLEDGE_RETRIEVAL"], ["模板", "PROMPT、CONTENT_TEMPLATE、TEXT_TRANSFORM"], ["集成", "HTTP_TOOL"]]),
        p("节点类型数量以 WorkflowNodeType 枚举为准，而不是旧产品材料中的节点统计。")
      ),
      section("context-and-routing", "上下文与路由",
        p("开始输入和每个节点输出都进入执行上下文。模板节点、大模型消息、HTTP 参数和结束输出可以引用上下文变量。条件、问题分类和节点执行结果共同决定后续边。"),
        note("变量契约", "节点之间没有自动修复类型不一致的机制。设计器调试时应检查真实输出结构，再配置后续变量路径。")
      )
    ]),
    article("technical", "knowledge-rag", "知识处理与 RAG 检索", "理解文档抽取、结构化分块、向量化、混合召回和上下文扩展。", "AI 工程师、知识平台研发", ["RAG", "文档解析", "分块", "混合检索"], ["DocumentTextExtractor", "KnowledgeDocumentSplitter", "KnowledgeBaseService"], [
      section("ingestion-pipeline", "入库链路",
        p("上传文件经格式校验和文本抽取后进入分块流程。DOCX、XLSX、PDF 使用专门提取逻辑，其他 Office 或网页格式可回退到 Tika。结构解析器覆盖 Markdown、纯文本、CSV 以及从 Office/PDF 提取的结构内容。"),
        list("文本模式：固定长度、段落、句子边界、语义、符号", "结构模式：结构感知、Markdown 标题、结构化表格、表格行", "支持预览、编辑、拆分、合并和调整切片", "嵌入向量与切片元数据共同写入存储")
      ),
      section("retrieval-pipeline", "检索链路",
        p("检索模式只有 KEYWORD、VECTOR 和 HYBRID。请求可以覆盖知识库默认模式。混合检索将向量命中与本地关键词命中合并，经过阈值过滤、重排和上下文扩展后返回。"),
        table(["默认项", "值"], [["切片策略", "SIMPLE_TEXT"], ["切片大小/重叠", "500 / 50"], ["检索模式", "HYBRID"], ["topK", "3"], ["向量维度", "1536"]]),
        note("默认值不是通用最优", "不同模型、语言和资料结构需要通过检索验证调整，而不是直接沿用默认参数。", "info")
      )
    ]),
    article("technical", "vector-stores", "向量存储", "比较 Memory、Elasticsearch、Milvus 与 Pgvector 的当前实现。", "架构师、AI 工程师、运维人员", ["pgvector", "Elasticsearch", "Milvus", "HNSW"], ["VectorStoreProviderRegistry", "PgvectorVectorStoreProvider", "向量实现源码"], [
      section("provider-options", "Provider 选择",
        table(["Provider", "适用范围", "部署特点"], [["MEMORY", "本地开发和小型测试", "随进程生命周期，不持久可靠"], ["ELASTICSEARCH", "已有 ES 基础设施或全文检索组合", "需要独立集群"], ["MILVUS", "独立向量基础设施", "使用 Milvus SDK"], ["PGVECTOR", "中小规模、希望复用 PostgreSQL", "业务库和向量可共用数据库实例"]])
      ),
      section("pgvector-behavior", "Pgvector 实现边界",
        p("Pgvector Provider 会创建或验证带维度的向量表，建立业务范围 B-tree 索引和余弦距离 HNSW 索引。查询使用余弦距离、相似度阈值、可选数据集过滤和 topK。"),
        code("sql", "CREATE EXTENSION IF NOT EXISTS vector;", "数据库初始化"),
        note("扩展需预先可用", "Provider 不负责安装 PostgreSQL vector 扩展。托管数据库必须先支持并启用 pgvector，应用账号还需要建表和建索引权限。", "warning")
      )
    ]),
    article("technical", "model-adapters", "模型 Provider 与协议适配", "理解对话、嵌入和 Stub 客户端的真实兼容边界。", "AI 工程师、集成人员", ["OpenAI 兼容", "Ollama", "模型适配"], ["OpenAiCompatibleChatModelClient", "ModelProviderEmbeddingClient"], [
      section("chat-protocol", "对话模型",
        p("当前真实对话客户端统一调用 OpenAI 兼容的 /chat/completions 接口。DeepSeek、Qwen 等名称是配置层供应商标签，并不代表存在不同私有协议适配器。Stub 用于测试和演示。")
      ),
      section("embedding-protocol", "嵌入模型",
        p("嵌入客户端支持 OPENAI/CUSTOM 的 /v1/embeddings，以及 Ollama 的 /api/embeddings 和 /api/embed。配置时需要让 endpoint、模型名和响应维度与实际服务一致。"),
        note("密钥边界", "模型密钥只能保存在服务端配置或密钥管理系统中，不应下发到浏览器。", "warning")
      )
    ]),
    article("technical", "agent-runtime", "智能体、会话与流式输出", "理解 Bot 配置、会话存储和 SSE 事件流。", "应用研发、前端集成人员", ["Bot", "SSE", "会话"], ["BotService", "ChatGatewayService", "ChatController"], [
      section("runtime-modes", "运行模式",
        p("Bot 可以绑定已发布工作流，也可以直连模型并选择知识库。会话记录用户消息、助手消息和业务上下文；工作流模式还可以保留节点执行轨迹。")
      ),
      section("streaming", "流式响应",
        p("Chat 端通过 SSE 接收增量文本、引用、路由、工具执行、确认、异步任务和完成事件。SSE 数据不使用普通 JSON 响应信封。"),
        list("message.delta / message.completed", "citation.added", "route.selected", "tool.started / tool.completed / tool.failed", "confirm.required", "job.started / job.progress / job.completed", "error / done")
      )
    ]),
    article("technical", "security-and-tenancy", "认证、租户上下文与资产授权", "说明三类接口认证、租户隔离和当前授权边界。", "安全架构师、后端研发", ["认证", "租户", "资产授权", "审计"], ["ApiAuthFilter", "OpenApiAuthFilter", "TenantBusinessGuard", "AssetGrantService"], [
      section("request-boundaries", "请求认证边界",
        table(["路径", "认证方式"], [["/api/**", "Bearer 登录令牌"], ["/api/open/**", "App Code + API Key"], ["/api/chat/**", "Chat Bearer 令牌或嵌入票据交换后的令牌"]]),
        p("Spring Security DSL 本身为 permitAll，但有序 Servlet Filter 实际执行上述认证，不能据此认为接口全局放行。")
      ),
      section("tenant-and-assets", "租户和资产",
        p("请求身份进入线程级租户与认证上下文，业务对象跨租户访问按不存在处理。资产授权覆盖 Bot、知识库、工作流和模型，按单位/部门及 SELF/SUBTREE 范围判断；资产归属单位可管理授权。"),
        note("当前授权缺口", "资产判断缺少调用上下文或单位时存在放行路径；生产化前应根据组织安全要求收紧，并用集成测试覆盖。角色目前不是业务资产授权的直接维度。", "warning")
      ),
      section("audit-boundary", "审计边界",
        p("认证、系统配置、Agent 和连接器等模块使用显式审计服务记录关键事件，但当前不是覆盖所有 HTTP 请求的统一拦截式审计。生产环境应结合网关、应用日志和集中审计平台。")
      )
    ]),
    article("technical", "persistence", "PostgreSQL、Flyway 与文件存储", "了解关系数据、向量数据和原始文件的持久化位置。", "数据库工程师、运维人员", ["PostgreSQL", "Flyway", "文件存储"], ["application.yml", "Flyway migration", "StorageSettingsController"], [
      section("relational-data", "关系数据",
        p("PostgreSQL 是默认数据库，Compose 示例使用 PostgreSQL 16。Flyway 在应用启动时执行版本迁移；达梦通过独立 Profile、驱动和迁移目录适配。不要把旧手册中的迁移版本号当作当前上限。")
      ),
      section("files-and-vectors", "文件与向量",
        p("上传原文件和编研输出可以写入配置的本地目录。外部向量由对应 Provider 保存；Pgvector 可以与业务表共享 PostgreSQL 实例。"),
        note("容器文件系统", "免费容器平台的本地磁盘通常是临时的。若关闭原文件保存，解析后的业务数据和向量仍可持久化，但下载原文件能力不可用。", "warning")
      )
    ]),
    article("technical", "deployment", "独立部署与配置边界", "说明本地、数据库、standalone 和可选集成 Profile。", "实施与运维人员", ["standalone", "Profile", "Nacos"], ["application-local.yml", "application-standalone.yml", "package-standalone.ps1"], [
      section("profiles", "运行 Profile",
        table(["配置", "用途"], [["local", "排除数据源/Flyway，使用可用的内存 Store"], ["standalone", "PostgreSQL、关闭 Nacos、启用 SPA 静态资源"], ["dameng", "达梦驱动与迁移适配"], ["nacos", "可选服务注册"], ["archive-integrated", "远程身份集成场景"]])
      ),
      section("production-checklist", "生产前检查",
        list("使用独立强密码和密钥管理", "限制模型与开放 API 出网范围", "配置数据库备份和迁移回滚方案", "为上传大小、请求频率和模型调用设置限制", "集中采集应用、审计和访问日志", "构建并验证管理端与 Chat 端静态资源"),
        note("单体不等于单点", "模块化单体简化交付，但高可用仍需要多实例、共享数据库/文件存储、无状态会话和负载均衡设计。", "info")
      )
    ]),
    article("technical", "testing-and-extension", "测试策略与二次开发", "基于现有边界扩展节点、模型和业务系统。", "研发负责人、二次开发人员", ["测试", "扩展", "节点开发"], ["server/src/test", "web tests", "开放客户端"], [
      section("quality-strategy", "现有测试层次",
        p("后端使用 JUnit 5、Spring Boot Test、H2 范围测试和数据库迁移契约测试；前端使用 Vitest。生产前还应补充真实 PostgreSQL/pgvector、模型 API、SSE 和浏览器端到端测试。")
      ),
      section("extension-points", "推荐扩展点",
        table(["目标", "优先边界"], [["新增节点", "扩展 WorkflowNodeType、执行器、配置校验和设计器 schema"], ["接入模型", "实现协议客户端并保持 Provider 配置契约"], ["接入向量库", "实现 VectorStoreProvider 并注册"], ["连接业务系统", "优先开放 API、Feign Client、HTTP 节点或 Connector"], ["替换身份", "实现远程身份适配并保持租户上下文"]]),
        note("先写契约测试", "工作流发布、租户隔离和开放认证属于共享边界，扩展前应先固定请求与持久化契约。", "info")
      )
    ])
  ]
};

const api: DocsCollection = {
  id: "api",
  title: "开放 API",
  description: "使用应用凭证安全调用智能体、知识库、工作流和模型能力。",
  articles: [
    article("api", "getting-started", "接入准备与快速验证", "注册第三方应用并完成第一个开放接口调用。", "系统集成人员", ["Open API", "App Code", "API Key"], ["open-api.yaml", "OpenApiAuthFilter", "开放 API 指南"], [
      section("prepare-credentials", "准备凭证",
        steps(["注册第三方应用", "在系统管理中创建应用并获得 App Code。"], ["生成 API Key", "密钥通常只在创建时显示一次，应立即保存到调用方服务端密钥系统。"], ["配置范围", "限制应用所属租户、组织和允许访问的资产。"], ["确定地址", "开放 API 前缀是 https://your-agi-flow.example.com/api/open。"])
      ),
      section("first-request", "第一个请求",
        code("bash", "curl 'https://your-agi-flow.example.com/api/open/bots' \\\n+  -H 'X-AGI-App-Code: YOUR_APP_CODE' \\\n+  -H 'X-AGI-Api-Key: YOUR_API_KEY' \\\n+  -H 'X-AGI-User-Id: external-user-001'", "列出智能体"),
        note("服务端调用", "App Code 和 API Key 不得写入浏览器 JavaScript、移动端包或公开仓库。", "warning")
      )
    ]),
    article("api", "authentication", "认证请求头与用户上下文", "区分必填应用凭证和可选业务身份上下文。", "后端集成人员、安全人员", ["请求头", "认证", "身份"], ["OpenApiAuthHeaders", "OpenApiCallerContextSupport"], [
      section("required-headers", "必填请求头",
        code("http", "X-AGI-App-Code: YOUR_APP_CODE\nX-AGI-Api-Key: YOUR_API_KEY", "所有 /api/open/** 请求"),
        p("缺少凭证返回 OPEN_API_AUTH_REQUIRED；应用不存在和密钥错误分别返回 APP_NOT_FOUND 与 APP_SECRET_INVALID。")
      ),
      section("caller-context", "可选调用上下文",
        code("http", "X-AGI-User-Id: external-user-001\nX-AGI-Unit-Id: unit-001\nX-AGI-Department-Ids: department-001,department-002\nX-AGI-Role-Ids: role-001", "推荐上下文"),
        p("这些 Header 用于审计和资产范围判断。部分请求 Body 也允许传入同名上下文，非空 Body 值优先。identity/resolve 从请求 Body 获取上下文。")
      )
    ]),
    article("api", "responses-and-errors", "响应信封、分页与错误码", "统一处理普通 JSON 响应和 SSE 事件流。", "接口开发人员", ["响应", "错误码", "分页", "SSE"], ["ApiResponse", "ErrorResponse", "GlobalExceptionHandler"], [
      section("json-envelope", "普通响应",
        code("json", "{\n  \"success\": true,\n  \"data\": {},\n  \"error\": null\n}", "成功响应"),
        code("json", "{\n  \"success\": false,\n  \"data\": null,\n  \"error\": {\n    \"code\": \"VALIDATION_ERROR\",\n    \"message\": \"Request validation failed\",\n    \"requestId\": \"...\",\n    \"details\": {}\n  }\n}", "失败响应")
      ),
      section("lists-and-streams", "列表与流式响应",
        p("常规列表通常使用 data.items 和 data.total。知识检索返回的 data 是命中数组。SSE 不使用 JSON 信封，应按 event 和 data 字段逐事件处理。"),
        list("认证：OPEN_API_AUTH_REQUIRED、APP_NOT_FOUND、APP_SECRET_INVALID、APP_DISABLED", "授权：APP_UNIT_SCOPE_DENIED、APP_ASSET_SCOPE_DENIED、IDENTITY_CONTEXT_MISSING", "业务：WORKFLOW_NOT_FOUND、WORKFLOW_RUN_NOT_FOUND、BOT_NOT_FOUND", "通用：VALIDATION_ERROR、BAD_REQUEST、INTERNAL_ERROR")
      )
    ]),
    article("api", "agent-chat", "智能体同步与流式对话", "通过开放接口运行 Bot、管理会话并接收 SSE。", "应用后端、前端集成人员", ["Bot API", "同步对话", "SSE"], ["OpenBotController", "ChatGatewayService"], [
      section("synchronous-chat", "同步调用",
        code("bash", "curl -X POST 'https://your-agi-flow.example.com/api/open/bots/BOT_ID/chat' \\\n+  -H 'X-AGI-App-Code: YOUR_APP_CODE' \\\n+  -H 'X-AGI-Api-Key: YOUR_API_KEY' \\\n+  -H 'Content-Type: application/json' \\\n+  -d '{\"message\":\"请介绍退款政策\",\"input\":{}}'", "同步对话"),
        p("可先 GET /bots 查看可用智能体。/run 适合一次性执行；/chat 保留对话语义，并可结合 sessionId。")
      ),
      section("streaming-chat", "会话与流式消息",
        p("流式路径为 POST /bots/{id}/sessions/{sessionId}/messages/stream。创建和查询会话通常需要 X-AGI-User-Id 或 Body userId。"),
        list("message.delta：增量文本", "citation.added：知识引用", "route.selected：路由结果", "tool.started/completed/failed：工具生命周期", "confirm.required：需要确认", "message.completed、error、done：结束状态"),
        note("不要按普通 JSON 解析", "SSE 连接应支持断开、超时、错误事件和最终 done 事件。", "warning")
      )
    ]),
    article("api", "knowledge-api", "知识库查询与检索", "列出授权知识库并执行带上下文的检索。", "RAG 集成人员", ["知识库 API", "检索", "topK"], ["OpenKnowledgeBaseController", "open-api.yaml"], [
      section("endpoints", "接口",
        table(["方法", "路径", "用途"], [["GET", "/api/open/knowledge-bases", "列出授权知识库"], ["GET", "/api/open/knowledge-bases/{id}", "查询详情"], ["POST", "/api/open/knowledge-bases/{id}/search", "检索知识片段"]])
      ),
      section("search-example", "检索示例",
        code("bash", "curl -X POST 'https://your-agi-flow.example.com/api/open/knowledge-bases/KB_ID/search' \\\n+  -H 'X-AGI-App-Code: YOUR_APP_CODE' \\\n+  -H 'X-AGI-Api-Key: YOUR_API_KEY' \\\n+  -H 'Content-Type: application/json' \\\n+  -d '{\"query\":\"退款申请需要哪些材料？\",\"topK\":5}'", "知识检索"),
        p("query 必填，topK 和用户/组织上下文可选。响应 data 是命中数组，不是分页对象。")
      )
    ]),
    article("api", "workflow-api", "工作流执行与状态查询", "调用已发布工作流并读取节点执行结果。", "业务系统集成人员", ["工作流 API", "执行", "状态"], ["OpenWorkflowController", "WorkflowExecutionStatus"], [
      section("endpoints", "接口",
        table(["方法", "路径", "用途"], [["GET", "/api/open/workflows", "列出已发布且授权的工作流"], ["GET", "/api/open/workflows/{id}", "查询工作流详情"], ["POST", "/api/open/workflows/{id}/runs", "执行工作流"], ["GET", "/api/open/workflow-runs/{executionId}", "查询执行状态"]])
      ),
      section("run-example", "执行示例",
        code("bash", "curl -X POST 'https://your-agi-flow.example.com/api/open/workflows/WORKFLOW_ID/runs' \\\n+  -H 'X-AGI-App-Code: YOUR_APP_CODE' \\\n+  -H 'X-AGI-Api-Key: YOUR_API_KEY' \\\n+  -H 'Content-Type: application/json' \\\n+  -d '{\"input\":{\"question\":\"请查询订单状态\"}}'", "执行工作流"),
        p("状态包括 RUNNING、WAITING_CONFIRM、SUCCEEDED 和 FAILED。调用方应保存 executionId，并对长任务查询状态或按业务约定处理等待确认。")
      )
    ]),
    article("api", "model-api", "模型供应商查询", "读取可供当前应用使用的模型元数据。", "平台集成人员", ["模型 API", "供应商"], ["OpenModelProviderController", "open-api.yaml"], [
      section("endpoints", "接口",
        table(["方法", "路径"], [["GET", "/api/open/model-providers"], ["GET", "/api/open/model-providers/{id}"]]),
        p("接口只返回已启用且授权的供应商。")
      ),
      section("public-fields", "公开字段",
        list("id、name、description", "modelType、modelUsage、model", "visionSupport、enabled"),
        note("不会返回密钥", "开放模型接口用于发现配置，不会向调用方暴露模型供应商 API Key。", "info")
      )
    ]),
    article("api", "java-client", "Java Feign Client", "在 Spring 应用中通过类型化客户端调用开放接口。", "Java 开发人员", ["Feign", "Java SDK"], ["aiworkflow-open-api-client/pom.xml", "AgiOpenApiClientAutoConfiguration"], [
      section("dependency-and-config", "依赖与配置",
        code("xml", "<dependency>\n  <groupId>com.mw.ai.agi</groupId>\n  <artifactId>aiworkflow-open-api-client</artifactId>\n  <version>0.1.0-SNAPSHOT</version>\n</dependency>", "Maven"),
        code("yaml", "agi:\n  openapi:\n    base-url: https://your-agi-flow.example.com\n    app-code: YOUR_APP_CODE\n    api-key: YOUR_API_KEY", "配置前缀 agi.openapi")
      ),
      section("client-boundary", "客户端范围",
        p("根包是 com.mw.ai.agi.openapi.client，提供 Bot、KnowledgeBase、Workflow、ModelProvider 和 Identity Feign Client。当前客户端不封装 SSE、嵌入票据和公开数据集同步。"),
        note("版本管理", "0.1.0-SNAPSHOT 是当前工程版本。正式发布应使用内部制品库和固定发布版本。")
      )
    ]),
    article("api", "chat-embed", "Chat 嵌入票据", "让可信业务系统安全打开嵌入式对话页面。", "门户与业务系统研发", ["嵌入", "ticket", "Chat"], ["OpenChatEmbedController", "EmbedTicketService", "ChatController"], [
      section("ticket-flow", "票据流程",
        steps(["服务端签发", "调用 POST /api/open/chat/embed-tickets，提交 userId 和 botId。"], ["打开页面", "跳转或 iframe 打开 /chat/bots/{botId}?ticket={ticket}。"], ["交换令牌", "Chat 端调用 POST /api/chat/embed-sessions/exchange。"], ["建立会话", "交换成功后使用返回的访问令牌调用 Chat API。"])
      ),
      section("security-properties", "安全属性",
        p("票据有过期时间、只能使用一次，并与指定 botId 绑定。签发响应包含 ticket 和 expireAt；默认有效期为 300 秒。"),
        note("不要通过前端签发", "创建嵌入票据需要开放 API 凭证，必须由可信业务后端调用。", "warning")
      )
    ]),
    article("api", "integration-security", "集成安全、限流与审计建议", "在生产接入中保护凭证、身份和模型资源。", "安全、架构与运维人员", ["安全", "限流", "审计"], ["开放 API 指南", "认证与审计源码"], [
      section("credential-security", "凭证与网络",
        list("API Key 进入服务端密钥管理系统", "为不同业务系统创建独立应用和密钥", "限制调用源网络和出站目标", "密钥轮换后立即更新调用方并撤销旧密钥", "日志中脱敏 Authorization、API Key 和模型密钥")
      ),
      section("runtime-controls", "运行控制",
        list("在网关按应用、用户和接口限流", "限制工作流输入大小、文件上传和并发", "为模型调用设置预算、超时和重试边界", "记录 requestId、应用、用户、资产和执行 ID", "对连续认证失败、越权和高成本调用告警"),
        note("应用内审计不是唯一防线", "当前审计由多个模块显式记录。生产环境需要网关访问日志、应用审计和基础设施日志共同形成完整链路。", "warning")
      )
    ])
  ]
};

export const zhCollections: DocsCollection[] = [userGuide, technical, api];
