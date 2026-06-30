import { useTranslation } from "react-i18next";
export function ExecutionTrace() {
  const { t } = useTranslation("demo");
  const items = t("agent.traceItems", {returnObjects:true}) as string[];
  return <div className="agent-trace"><strong>{t("agent.traceTitle")}</strong><ol>{items.map((item,index)=><li key={item}>{item} <small>{[42,96,184][index]} ms</small></li>)}</ol></div>;
}
