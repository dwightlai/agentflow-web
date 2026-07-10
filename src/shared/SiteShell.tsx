import { Mail, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink } from "react-router-dom";
import { LanguageSwitcher, useLocalizedPath } from "../i18n/LanguageSwitcher";
import { ProductLaunchButton } from "../product-bridge/ProductLaunchButton";

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useTranslation("common");
  const path = useLocalizedPath();
  const links = ["capabilities", "solutions", "demo", "technology"] as const;

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">{t("shell.skip")}</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to={path("/")} aria-label="AGI Flow">
            <span className="brand-mark" aria-hidden="true">A</span>
            <span>AGI Flow</span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={t(menuOpen ? "shell.closeMenu" : "shell.openMenu")}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label={t("shell.primaryNav")}>
            {links.map((link) => (
              <NavLink key={link} to={path(`/${link}`)} onClick={() => setMenuOpen(false)}>
                {t(`nav.${link}`)}
              </NavLink>
            ))}
            <NavLink to={path("/docs")} onClick={() => setMenuOpen(false)}>{t("nav.docs")}</NavLink>
            <LanguageSwitcher variant="mobile" />
          </nav>
          <LanguageSwitcher variant="desktop" />
          <Link className="header-cta" to={path("/demo")}>{t("shell.start")}</Link>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <Link className="footer-brand" to={path("/")} aria-label={t("shell.homeLabel")}>AGI Flow</Link>
            <p>{t("shell.tagline")}</p>
          </div>
          <div className="footer-links" aria-label={t("shell.footerNav")}>
            <ProductLaunchButton className="footer-product-button" />
            <Link to={path("/docs")}>{t("shell.technicalDocs")}</Link>
            <Link to={path("/technology")}>{t("nav.technology")}</Link>
            <a className="footer-contact" href={`mailto:${t("shell.contactEmail")}`}>
              <Mail aria-hidden="true" />
              <span>{t("shell.contactLabel")}</span>
              <span>{t("shell.contactEmail")}</span>
            </a>
          </div>
          <p className="footer-meta">{t("shell.footerMeta")}</p>
        </div>
      </footer>
    </div>
  );
}
