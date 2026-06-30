import { ArrowDown, ArrowRight, Boxes, Braces, Database, GitBranch, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { capabilities } from "../content/site-content";
import { ProductMedia } from "../shared/ProductMedia";

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="section-inner hero-grid">
          <div className="hero-copy">
            <p className="hero-product">Agent Flow</p>
            <h1>构建并运营企业 AI 应用</h1>
            <p className="hero-lead">
              连接模型、企业知识与业务系统，通过工作流构建、发布和治理可信的业务智能体。
            </p>
            <div className="hero-actions">
              <Link className="button" to="/demo">
                开始演示 <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="button button-secondary" to="/capabilities">
                查看产品能力
              </Link>
            </div>
            <dl className="hero-facts">
              <div><dt>部署</dt><dd>私有化 / 信创</dd></div>
              <div><dt>接入</dt><dd>开放 API</dd></div>
              <div><dt>治理</dt><dd>权限 / 审计</dd></div>
            </dl>
          </div>
          <div className="hero-product-view" aria-label="Agent Flow 产品界面预览">
            <div className="product-window">
              <div className="window-bar"><span /><span /><span /><b>Agent Flow / 工作流编排</b></div>
              <div className="window-body">
                <aside><i /><i /><i /><i /></aside>
                <div className="flow-canvas">
                  <div className="flow-node node-start"><Braces /><span>问题输入</span><small>已接收</small></div>
                  <div className="flow-line line-one" />
                  <div className="flow-node node-knowledge"><Database /><span>知识检索</span><small>3 条引用</small></div>
                  <div className="flow-line line-two" />
                  <div className="flow-node node-model"><GitBranch /><span>模型生成</span><small>流式输出</small></div>
                  <div className="run-status"><span /> 调试运行成功 <b>1.28s</b></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <a className="next-section-cue" data-testid="next-section-cue" href="#capabilities">
          继续查看平台能力 <ArrowDown aria-hidden="true" />
        </a>
      </section>

      <section className="capability-preview" id="capabilities">
        <div className="section-inner">
          <div className="section-heading">
            <p className="eyebrow">PLATFORM FOUNDATION</p>
            <h2>从知识资产到可运营应用</h2>
          </div>
          <div className="capability-strip">
            {capabilities.slice(0, 3).map((item) => (
              <article key={item.slug}>
                <span>{item.index}</span>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="product-proof">
        <div className="section-inner proof-grid">
          <div>
            <p className="eyebrow">ONE OPERATING PLANE</p>
            <h2>统一管理构建、发布与运行</h2>
            <p>团队在同一平台维护知识、流程、智能体和模型，降低跨系统协作成本。</p>
            <ul className="check-list">
              <li><Boxes />资产可复用、版本可管理</li>
              <li><ShieldCheck />权限有边界、过程可审计</li>
            </ul>
          </div>
          <ProductMedia
            src="/media/dashboard.png"
            alt="Agent Flow 运营控制台"
            caption="应用运行与资源概览"
            aspectRatio="16 / 9"
          />
        </div>
      </section>
    </>
  );
}
