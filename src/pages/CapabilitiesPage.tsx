import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { getCapabilities } from "../content/site-content";
import { useLocalizedPath } from "../i18n/LanguageSwitcher";
import { ProductMedia } from "../shared/ProductMedia";
import { CapabilityVisual } from "./CapabilityVisual";

export function CapabilitiesPage() {
  const { t } = useTranslation("marketing");
  const path = useLocalizedPath();
  const capabilities = getCapabilities(t);
  return <div className="marketing-page">
    <header className="page-intro section-inner"><p className="eyebrow">{t("capabilitiesPage.eyebrow")}</p><h1>{t("capabilitiesPage.title")}</h1><p>{t("capabilitiesPage.intro")}</p></header>
    <section className="section-inner capability-list">{capabilities.map((item, index) =>
      <article className="capability-row" id={item.slug} key={item.slug}>
        <div className="row-index">{item.index}</div>
        <div className="row-copy"><h2>{item.name}</h2><p>{item.summary}</p><strong>{item.proof}</strong><Link to={path(`/docs/capabilities/${item.slug}`)}>{t("capabilitiesPage.learn")} <ArrowUpRight aria-hidden="true" /></Link></div>
        {index < 3 ? <ProductMedia src={item.image} alt={t("capabilitiesPage.mediaAlt", { name: item.name })} aspectRatio="16 / 10" /> : <CapabilityVisual type={item.slug as "models" | "connectors" | "governance" | "operations"} />}
      </article>)}</section>
  </div>;
}
