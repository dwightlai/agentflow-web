import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { DemoCenterPage } from "../demo/DemoCenterPage";
import { capabilities } from "../content/site-content";
import { CapabilitiesPage } from "../pages/CapabilitiesPage";
import { DocsPage } from "../pages/DocsPage";
import { HomePage } from "../pages/HomePage";
import { SolutionsPage } from "../pages/SolutionsPage";
import { TechnologyPage } from "../pages/TechnologyPage";
import { SiteShell } from "../shared/SiteShell";

const routeTitles: Record<string, string> = {
  "/": "Agent Flow | 企业 AI 应用平台",
  "/capabilities": "产品能力 | Agent Flow",
  "/solutions": "解决方案 | Agent Flow",
  "/technology": "技术架构 | Agent Flow",
  "/demo": "演示中心 | Agent Flow",
  "/docs": "技术文档 | Agent Flow"
};

function RouteExperience() {
  const { pathname } = useLocation();

  useEffect(() => {
    const capability = pathname.match(/^\/docs\/capabilities\/([^/]+)$/)?.[1];
    const capabilityName = capabilities.find((item) => item.slug === capability)?.name;
    document.title = capabilityName
      ? `${capabilityName}文档 | Agent Flow`
      : routeTitles[pathname] ?? "页面未找到 | Agent Flow";
    window.scrollTo(0, 0);
    document.getElementById("main-content")?.focus();
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <SiteShell>
      <RouteExperience />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/capabilities" element={<CapabilitiesPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/docs/capabilities/:slug" element={<DocsPage />} />
        <Route path="/demo" element={<DemoCenterPage />} />
        <Route
          path="*"
          element={
            <section className="page-placeholder">
              <h1>页面未找到</h1>
            </section>
          }
        />
      </Routes>
    </SiteShell>
  );
}
