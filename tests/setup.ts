import "@testing-library/jest-dom/vitest";
import i18n from "../src/i18n/i18n";

window.scrollTo = vi.fn();

beforeEach(async () => {
  await i18n.changeLanguage("zh");
});
