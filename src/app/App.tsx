import { Route, Routes } from "react-router-dom";
import { CapabilitiesPage } from "../pages/CapabilitiesPage";
import { HomePage } from "../pages/HomePage";
import { SolutionsPage } from "../pages/SolutionsPage";
import { TechnologyPage } from "../pages/TechnologyPage";
import { SiteShell } from "../shared/SiteShell";

export function App() {
  return (
    <SiteShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/capabilities" element={<CapabilitiesPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route
          path="/demo"
          element={
            <section className="page-placeholder">
              <h1>演示中心</h1>
            </section>
          }
        />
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
