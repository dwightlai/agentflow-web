import { Route, Routes } from "react-router-dom";
import { DemoCenterPage } from "../demo/DemoCenterPage";
import {
  LocaleBoundary,
  RootLocaleRedirect
} from "../i18n/LocaleBoundary";
import { CapabilitiesPage } from "../pages/CapabilitiesPage";
import { DocsPage } from "../pages/DocsPage";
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
        <Route path="docs" element={<DocsPage />} />
        <Route path="docs/capabilities/:slug" element={<DocsPage />} />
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
