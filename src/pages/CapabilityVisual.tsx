import { useTranslation } from "react-i18next";

type VisualType = "models" | "connectors" | "governance" | "operations";

export function CapabilityVisual({ type }: { type: VisualType }) {
  const { t } = useTranslation("marketing");
  if (type === "models") return <figure className="capability-visual visual-models" role="img" aria-label={t("visuals.models.label")}>
    <div className="visual-chips"><span>DeepSeek</span><span>Qwen</span><span>Ollama</span></div><div className="visual-router"><strong>{t("visuals.models.router")}</strong><small>{t("visuals.models.detail")}</small></div><div className="visual-meter"><i style={{ width: "68%" }} /><span>{t("visuals.models.quota")}</span></div>
  </figure>;
  if (type === "connectors") return <figure className="capability-visual visual-connectors" role="img" aria-label={t("visuals.connectors.label")}>
    <div className="visual-node">{t("visuals.connectors.source")}<small>{t("visuals.connectors.sourceDetail")}</small></div><div className="visual-flow"><span>REST</span><i /><span>EVENT</span></div><div className="visual-node accent">Agent Flow API<small>{t("visuals.connectors.apiDetail")}</small></div>
  </figure>;
  if (type === "governance") {
    const rows = t("visuals.governance.rows", { returnObjects: true }) as string[][];
    return <figure className="capability-visual visual-governance" role="img" aria-label={t("visuals.governance.label")}>{rows.map(([name, value]) => <div className="permission-row" key={name}><b>{name}</b><span>{value}</span></div>)}<div className="audit-line"><span>09:42</span><strong>{t("visuals.governance.event")}</strong><em>{t("visuals.governance.success")}</em></div></figure>;
  }
  const metrics = t("visuals.operations.metrics", { returnObjects: true }) as string[][];
  return <figure className="capability-visual visual-operations" role="img" aria-label={t("visuals.operations.label")}><div className="metric-strip">{metrics.map(([value, label]) => <span key={label}><b>{value}</b>{label}</span>)}</div><div className="mini-chart" aria-hidden="true">{[38,55,46,72,63,84,76,91].map((height,index) => <i key={index} style={{height:`${height}%`}} />)}</div><div className="incident-row"><span className="status-dot" />{t("visuals.operations.incident")} <b>{t("visuals.operations.located")}</b></div></figure>;
}
