import { ArrowDown, ArrowRight, Boxes, Braces, Database, GitBranch, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { getCapabilities } from "../content/site-content";
import { useLocalizedPath } from "../i18n/LanguageSwitcher";
import { ProductMedia } from "../shared/ProductMedia";

export function HomePage() {
  const { t } = useTranslation("marketing");
  const path = useLocalizedPath();
  const capabilities = getCapabilities(t);
  const facts = t("home.facts", { returnObjects: true }) as {label:string;value:string}[];
  const proofItems = t("home.proofItems", { returnObjects: true }) as string[];
  return <>
    <section className="home-hero"><div className="section-inner hero-grid"><div className="hero-copy"><p className="hero-product">Agent Flow</p><h1>{t("home.title")}</h1><p className="hero-lead">{t("home.lead")}</p><div className="hero-actions"><Link className="button" to={path("/demo")}>{t("home.start")} <ArrowRight aria-hidden="true" /></Link><Link className="button button-secondary" to={path("/capabilities")}>{t("home.viewCapabilities")}</Link></div><dl className="hero-facts">{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl></div>
      <div className="hero-product-view" aria-label={t("home.previewLabel")}><div className="product-window"><div className="window-bar"><span/><span/><span/><b>{t("home.previewTitle")}</b></div><div className="window-body"><aside><i/><i/><i/><i/></aside><div className="flow-canvas"><div className="flow-node node-start"><Braces/><span>{t("home.nodes.input")}</span><small>{t("home.nodes.received")}</small></div><div className="flow-line line-one"/><div className="flow-node node-knowledge"><Database/><span>{t("home.nodes.retrieval")}</span><small>{t("home.nodes.citations")}</small></div><div className="flow-line line-two"/><div className="flow-node node-model"><GitBranch/><span>{t("home.nodes.generation")}</span><small>{t("home.nodes.streaming")}</small></div><div className="run-status"><span/> {t("home.nodes.success")} <b>1.28s</b></div></div></div></div></div></div>
      <a className="next-section-cue" data-testid="next-section-cue" href="#capabilities">{t("home.continue")} <ArrowDown aria-hidden="true"/></a>
    </section>
    <section className="capability-preview" id="capabilities"><div className="section-inner"><div className="section-heading"><p className="eyebrow">{t("home.foundationEyebrow")}</p><h2>{t("home.foundationTitle")}</h2></div><div className="capability-strip">{capabilities.slice(0,3).map((item) => <article key={item.slug}><span>{item.index}</span><h3>{item.name}</h3><p>{item.summary}</p></article>)}</div></div></section>
    <section className="product-proof"><div className="section-inner proof-grid"><div><p className="eyebrow">{t("home.proofEyebrow")}</p><h2>{t("home.proofTitle")}</h2><p>{t("home.proofText")}</p><ul className="check-list"><li><Boxes/>{proofItems[0]}</li><li><ShieldCheck/>{proofItems[1]}</li></ul></div><ProductMedia src="/media/dashboard.png" alt={t("home.dashboardAlt")} caption={t("home.dashboardCaption")} aspectRatio="16 / 9"/></div></section>
  </>;
}
