import { Check, CloudCog, LockKeyhole, Network } from "lucide-react";
import { technologyGroups } from "../content/site-content";

export function TechnologyPage() {
  return (
    <div className="marketing-page technology-page">
      <header className="page-intro section-inner">
        <p className="eyebrow">TECHNOLOGY</p>
        <h1>技术架构</h1>
        <p>面向企业环境设计的开放架构，在集成效率、部署自主性和安全治理之间取得平衡。</p>
      </header>
      <section className="section-inner architecture">
        <div className="architecture-head">
          <h2>分层、开放、可替换</h2>
          <p>每一层都通过稳定边界协作，便于接入现有基础设施。</p>
        </div>
        <div className="architecture-stack">
          {technologyGroups.map((group) => (
            <article key={group.label}>
              <h3>{group.label}</h3>
              <div>
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="trust-band">
        <div className="section-inner trust-grid">
          <article><CloudCog /><h2>私有化部署</h2><p>运行在客户自有网络与基础设施中，支持国产化环境适配。</p></article>
          <article><LockKeyhole /><h2>授权与审计</h2><p>租户、角色、资产多层授权，关键操作全程留痕。</p></article>
          <article><Network /><h2>企业级集成</h2><p>标准接口连接模型、数据源与既有业务应用。</p></article>
        </div>
        <div className="section-inner compliance-line">
          {["数据隔离", "访问控制", "运行可观测", "信创适配"].map((item) => (
            <span key={item}><Check aria-hidden="true" />{item}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
