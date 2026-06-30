import { Check, CloudCog, LockKeyhole, Network } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getTechnologyGroups } from "../content/site-content";

export function TechnologyPage() {
  const { t } = useTranslation("marketing");
  const groups = getTechnologyGroups(t);
  const trust = t("technologyPage.trust", { returnObjects: true }) as {title:string;text:string}[];
  const compliance = t("technologyPage.compliance", { returnObjects: true }) as string[];
  const icons = [CloudCog, LockKeyhole, Network];
  return <div className="marketing-page technology-page"><header className="page-intro section-inner"><p className="eyebrow">{t("technologyPage.eyebrow")}</p><h1>{t("technologyPage.title")}</h1><p>{t("technologyPage.intro")}</p></header>
    <section className="section-inner architecture"><div className="architecture-head"><h2>{t("technologyPage.stackTitle")}</h2><p>{t("technologyPage.stackText")}</p></div><div className="architecture-stack">{groups.map((group) => <article key={group.label}><h3>{group.label}</h3><div>{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div></section>
    <section className="trust-band"><div className="section-inner trust-grid">{trust.map((item,index) => { const Icon=icons[index]; return <article key={item.title}><Icon /><h2>{item.title}</h2><p>{item.text}</p></article>; })}</div><div className="section-inner compliance-line">{compliance.map((item) => <span key={item}><Check aria-hidden="true" />{item}</span>)}</div></section>
  </div>;
}
