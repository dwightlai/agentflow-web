import enCommon from "../src/i18n/locales/en/common.json";
import enDemo from "../src/i18n/locales/en/demo.json";
import enErrors from "../src/i18n/locales/en/errors.json";
import enMarketing from "../src/i18n/locales/en/marketing.json";
import zhCommon from "../src/i18n/locales/zh/common.json";
import zhDemo from "../src/i18n/locales/zh/demo.json";
import zhErrors from "../src/i18n/locales/zh/errors.json";
import zhMarketing from "../src/i18n/locales/zh/marketing.json";

type TranslationTree = Record<string, unknown> | unknown[];

function leafKeys(tree: TranslationTree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string" ? [path] : leafKeys(value as TranslationTree, path);
  });
}

const resources = {
  common: { en: enCommon, zh: zhCommon },
  marketing: { en: enMarketing, zh: zhMarketing },
  demo: { en: enDemo, zh: zhDemo },
  errors: { en: enErrors, zh: zhErrors }
};

describe.each(Object.entries(resources))("%s translations", (_namespace, locales) => {
  it("has a non-empty and identical key set in English and Chinese", () => {
    const englishKeys = leafKeys(locales.en).sort();
    const chineseKeys = leafKeys(locales.zh).sort();

    expect(englishKeys.length).toBeGreaterThan(0);
    expect(chineseKeys).toEqual(englishKeys);
  });
});
