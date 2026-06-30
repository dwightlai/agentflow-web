import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { getCapabilities } from "../content/site-content";
import { useLocalizedPath } from "../i18n/LanguageSwitcher";
import { ProductMedia } from "../shared/ProductMedia";

export function DocsPage() {
  const { t } = useTranslation("marketing");
  const path = useLocalizedPath();
  const { slug } = useParams();
  const capabilities = getCapabilities(t);
  const capability = capabilities.find((item) => item.slug === slug);
  if (slug && !capability) return <section className="page-placeholder"><h1>{t("docs.notFound")}</h1><Link to={path("/docs")}>{t("docs.back")}</Link></section>;
  if (capability) return <div className="marketing-page"><article className="page-intro section-inner"><Link to={path("/docs")}><ArrowLeft aria-hidden="true" /> {t("docs.back")}</Link><p className="eyebrow">{t("docs.guideEyebrow")}</p><h1>{capability.name}</h1><p>{capability.summary}</p><strong>{capability.proof}</strong><ProductMedia src={capability.image} alt={t("capabilitiesPage.mediaAlt", {name: capability.name})} aspectRatio="16 / 10" /></article></div>;
  return <div className="marketing-page"><header className="page-intro section-inner"><p className="eyebrow">{t("docs.eyebrow")}</p><h1>{t("docs.title")}</h1><p>{t("docs.intro")}</p></header><section className="section-inner capability-list">{capabilities.map((item) => <article className="capability-row" key={item.slug}><div className="row-index">{item.index}</div><div className="row-copy"><h2><Link to={path(`/docs/capabilities/${item.slug}`)}>{item.name}</Link></h2><p>{item.summary}</p><Link to={path(`/docs/capabilities/${item.slug}`)}>{t("docs.read")} <ArrowRight aria-hidden="true" /></Link></div></article>)}</section></div>;
}
