import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enCommon from "./locales/en/common.json";
import enDemo from "./locales/en/demo.json";
import enErrors from "./locales/en/errors.json";
import enMarketing from "./locales/en/marketing.json";
import zhCommon from "./locales/zh/common.json";
import zhDemo from "./locales/zh/demo.json";
import zhErrors from "./locales/zh/errors.json";
import zhMarketing from "./locales/zh/marketing.json";

export const defaultLocale = "en";

export const resources = {
  en: {
    common: enCommon,
    marketing: enMarketing,
    demo: enDemo,
    errors: enErrors
  },
  zh: {
    common: zhCommon,
    marketing: zhMarketing,
    demo: zhDemo,
    errors: zhErrors
  }
} as const;

void i18n.use(initReactI18next).init({
  resources,
  fallbackLng: defaultLocale,
  supportedLngs: Object.keys(resources),
  defaultNS: "common",
  ns: ["common", "marketing", "demo", "errors"],
  interpolation: {
    escapeValue: false
  },
  saveMissing: true,
  missingKeyHandler: (_languages, namespace, key) => {
    console.warn(`[i18n] Missing translation: ${namespace}:${key}`);
  },
  react: {
    useSuspense: false
  }
});

export default i18n;
