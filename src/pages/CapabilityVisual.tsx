const labels = {
  models: "模型路由与配额示意",
  connectors: "连接器与开放接口示意",
  governance: "分级授权与审计示意",
  operations: "运行指标与异常定位示意"
} as const;

export function CapabilityVisual({ type }: { type: keyof typeof labels }) {
  if (type === "models") {
    return <figure className="capability-visual visual-models" role="img" aria-label={labels[type]}>
      <div className="visual-chips"><span>DeepSeek</span><span>Qwen</span><span>Ollama</span></div>
      <div className="visual-router"><strong>智能路由</strong><small>成本 · 延迟 · 配额</small></div>
      <div className="visual-meter"><i style={{ width: "68%" }} /><span>本月配额 68%</span></div>
    </figure>;
  }
  if (type === "connectors") {
    return <figure className="capability-visual visual-connectors" role="img" aria-label={labels[type]}>
      <div className="visual-node">业务系统<small>OA · 档案 · CRM</small></div>
      <div className="visual-flow"><span>REST</span><i /><span>EVENT</span></div>
      <div className="visual-node accent">Agent Flow API<small>鉴权 · 限流 · 审计</small></div>
    </figure>;
  }
  if (type === "governance") {
    return <figure className="capability-visual visual-governance" role="img" aria-label={labels[type]}>
      <div className="permission-row"><b>平台管理员</b><span>全局策略</span></div>
      <div className="permission-row"><b>组织 / 部门</b><span>资产授权</span></div>
      <div className="permission-row"><b>业务用户</b><span>按需使用</span></div>
      <div className="audit-line"><span>09:42</span><strong>授权变更已记录</strong><em>成功</em></div>
    </figure>;
  }
  return <figure className="capability-visual visual-operations" role="img" aria-label={labels[type]}>
    <div className="metric-strip"><span><b>99.2%</b>成功率</span><span><b>1.28s</b>平均耗时</span><span><b>2</b>待处理</span></div>
    <div className="mini-chart" aria-hidden="true">{[38, 55, 46, 72, 63, 84, 76, 91].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
    <div className="incident-row"><span className="status-dot" />知识检索节点延迟升高 <b>已定位</b></div>
  </figure>;
}
