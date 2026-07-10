import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { DemoCenterPage } from "../demo/DemoCenterPage";
import {
  LocaleBoundary,
  RootLocaleRedirect
} from "../i18n/LocaleBoundary";
import { CapabilitiesPage } from "../pages/CapabilitiesPage";
import { DocsArticlePage } from "../docs/DocsArticlePage";
import { DocsHomePage } from "../docs/DocsHomePage";
import { LEGACY_CAPABILITY_DOCS } from "../docs/content/docs-catalog";
import { useLocalizedPath } from "../i18n/LanguageSwitcher";
import { HomePage } from "../pages/HomePage";
import { SolutionsPage } from "../pages/SolutionsPage";
import { TechnologyPage } from "../pages/TechnologyPage";
import { SiteShell } from "../shared/SiteShell";
import { useTranslation } from "react-i18next";

function ContentRoutes() {
  const { t } = useTranslation("marketing");
  return (
    <SiteShell>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="capabilities" element={<CapabilitiesPage />} />
        <Route path="solutions" element={<SolutionsPage />} />
        <Route path="technology" element={<TechnologyPage />} />
        <Route path="docs" element={<DocsHomePage />} />
        <Route path="docs/capabilities/:slug" element={<LegacyDocsRedirect />} />
        <Route path="docs/:collection/:slug" element={<DocsArticlePage />} />
        <Route path="demo" element={<DemoCenterPage />} />
        <Route
          path="*"
          element={
            <section className="page-placeholder">
              <h1>{t("notFound.title")}</h1>
            </section>
          }
        />
      </Routes>
    </SiteShell>
  );
}

function LegacyDocsRedirect() {
  const { slug } = useParams();
  const path = useLocalizedPath();
  const destination = slug ? LEGACY_CAPABILITY_DOCS[slug] : undefined;
  return <Navigate replace to={path(destination ?? "/docs/not-found/not-found")} />;
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLocaleRedirect />} />
      <Route
        path="/:locale/*"
        element={
          <LocaleBoundary>
            <ContentRoutes />
          </LocaleBoundary>
        }
      />
      <Route
        path="*"
        element={
          <LocaleBoundary>
            <div />
          </LocaleBoundary>
        }
      />
    </Routes>
  );
}
