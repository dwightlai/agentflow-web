import { useEffect, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Navigate, useLocation, useParams } from "react-router-dom";
import i18n from "./i18n";
import {
  detectLocale,
  getInvalidLocaleFallback,
  isLocale,
  localizedPath,
  saveLocale,
  type Locale
} from "./locale";

const routeTitleKeys: Record<string, string> = {
  "": "meta.routes.home",
  capabilities: "meta.routes.capabilities",
  solutions: "meta.routes.solutions",
  technology: "meta.routes.technology",
  demo: "meta.routes.demo",
  docs: "meta.routes.docs"
};

function upsertMetaDescription(content: string) {
  let element = document.querySelector<HTMLMetaElement>("meta[name='description']");
  if (!element) {
    element = document.createElement("meta");
    element.name = "description";
    document.head.append(element);
  }
  element.content = content;
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel='${rel}'][hreflang='${hreflang}']`
    : `link[rel='${rel}']`;
  let element = document.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    if (hreflang) {
      element.hreflang = hreflang;
    }
    document.head.append(element);
  }
  element.href = href;
}

function updateMetadata(locale: Locale, pathname: string, title: string, description: string) {
  const contentPath = pathname.replace(/^\/(?:zh|en)/, "") || "/";
  const suffix = contentPath === "/" ? "" : contentPath;
  const origin = window.location.origin;

  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  document.title = title;
  upsertMetaDescription(description);
  upsertLink("canonical", `${origin}/${locale}${suffix}`);
  upsertLink("alternate", `${origin}/en${suffix}`, "en");
  upsertLink("alternate", `${origin}/zh${suffix}`, "zh-CN");
}

export function LocaleBoundary({ children }: { children: ReactNode }) {
  const { locale } = useParams();
  const location = useLocation();
  const { t } = useTranslation("marketing");

  useEffect(() => {
    if (!isLocale(locale)) {
      return;
    }

    saveLocale(locale);
    if (i18n.resolvedLanguage !== locale) {
      void i18n.changeLanguage(locale);
    }

    const firstSegment = location.pathname
      .replace(/^\/(?:zh|en)\/?/, "")
      .split("/")[0];
    updateMetadata(
      locale,
      location.pathname,
      t(routeTitleKeys[firstSegment] ?? "meta.notFoundTitle"),
      t("meta.defaultDescription")
    );
    window.scrollTo(0, 0);
    document.getElementById("main-content")?.focus();
  }, [locale, location.pathname, t]);

  if (!isLocale(locale)) {
    return (
      <Navigate
        replace
        to={localizedPath(
          getInvalidLocaleFallback(),
          location.pathname,
          location.search,
          location.hash
        )}
      />
    );
  }

  return children;
}

export function RootLocaleRedirect() {
  const location = useLocation();
  return (
    <Navigate
      replace
      to={localizedPath(detectLocale(), "/", location.search, location.hash)}
    />
  );
}
