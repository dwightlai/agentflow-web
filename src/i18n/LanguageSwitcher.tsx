import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useParams } from "react-router-dom";
import { isLocale, localizedPath, type Locale } from "./locale";

export function useLocalizedPath() {
  const { locale } = useParams();
  const location = useLocation();
  const routeLocale = location.pathname.split("/").filter(Boolean)[0];
  const activeLocale: Locale = isLocale(locale) ? locale : isLocale(routeLocale) ? routeLocale : "en";
  return (path: string) => localizedPath(activeLocale, path);
}

export function LanguageSwitcher({ variant }: { variant: "desktop" | "mobile" }) {
  const { t } = useTranslation("common");
  const { locale } = useParams();
  const location = useLocation();

  return (
    <nav
      className={`language-switcher language-switcher-${variant}`}
      aria-label={t("language.label")}
      data-testid={`${variant}-language-switcher`}
    >
      <Languages aria-hidden="true" />
      {(["zh", "en"] as const).map((target) => (
        <Link
          key={target}
          to={localizedPath(target, location.pathname, location.search, location.hash)}
          aria-current={locale === target ? "true" : undefined}
          lang={target === "zh" ? "zh-CN" : "en"}
        >
          {t(`language.${target}`)}
        </Link>
      ))}
    </nav>
  );
}
