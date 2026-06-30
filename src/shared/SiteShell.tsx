import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { ProductLaunchButton } from "../product-bridge/ProductLaunchButton";

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { to: "/capabilities", label: "产品能力" },
    { to: "/solutions", label: "解决方案" },
    { to: "/demo", label: "演示中心" },
    { to: "/technology", label: "技术架构" }
  ];

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        跳至主要内容
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="Agent Flow">
            <span className="brand-mark" aria-hidden="true">A</span>
            <span>Agent Flow</span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "关闭主菜单" : "打开主菜单"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav
            id="primary-navigation"
            className={`primary-nav${menuOpen ? " is-open" : ""}`}
            aria-label="主导航"
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/docs">文档</Link>
          </nav>
          <Link className="header-cta" to="/demo">
            开始体验
          </Link>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <Link className="footer-brand" to="/" aria-label="返回 Agent Flow 首页">
              Agent Flow
            </Link>
            <p>企业 AI 应用构建与运营平台</p>
          </div>
          <div className="footer-links" aria-label="页脚导航">
            <ProductLaunchButton className="footer-product-button" />
            <Link to="/docs">技术文档</Link>
            <Link to="/technology">技术架构</Link>
          </div>
          <p className="footer-meta">知识、流程与智能体，在同一平台持续运营。</p>
        </div>
      </footer>
    </div>
  );
}
