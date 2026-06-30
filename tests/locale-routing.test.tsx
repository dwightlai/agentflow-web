import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { App } from "../src/app/App";
import { LOCALE_STORAGE_KEY } from "../src/i18n/locale";

function LocationProbe() {
  const location = useLocation();
  return (
    <output data-testid="location">
      {location.pathname}
      {location.search}
      {location.hash}
    </output>
  );
}

function renderAt(entry: string) {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <App />
      <LocationProbe />
    </MemoryRouter>
  );
}

function setBrowserLanguage(language: string) {
  vi.spyOn(window.navigator, "language", "get").mockReturnValue(language);
}

describe("locale routing", () => {
  beforeEach(() => {
    localStorage.clear();
    document.head
      .querySelectorAll("link[rel='canonical'], link[rel='alternate']")
      .forEach((element) => element.remove());
    document.documentElement.removeAttribute("lang");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("detects Chinese at the root and preserves query and hash", async () => {
    setBrowserLanguage("zh-CN");
    renderAt("/?source=campaign#details");

    await waitFor(() => {
      expect(screen.getByTestId("location")).toHaveTextContent(
        "/zh?source=campaign#details"
      );
    });
  });

  it("prefers a saved locale over the browser language", async () => {
    localStorage.setItem(LOCALE_STORAGE_KEY, "en");
    setBrowserLanguage("zh-CN");
    renderAt("/");

    await waitFor(() => {
      expect(screen.getByTestId("location")).toHaveTextContent("/en");
    });
  });

  it.each([
    ["/zh/solutions", "zh"],
    ["/en/docs", "en"]
  ])("renders supported route %s and persists %s", async (path, locale) => {
    renderAt(path);

    await waitFor(() => {
      expect(screen.getByTestId("location")).toHaveTextContent(path);
      expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe(locale);
    });
  });

  it("redirects an unsupported locale to the preference and keeps route state", async () => {
    localStorage.setItem(LOCALE_STORAGE_KEY, "zh");
    renderAt("/fr/demo?scenario=support#trace");

    await waitFor(() => {
      expect(screen.getByTestId("location")).toHaveTextContent(
        "/zh/demo?scenario=support#trace"
      );
    });
  });

  it("falls back unsupported locales to English without a saved preference", async () => {
    setBrowserLanguage("zh-CN");
    renderAt("/fr/demo");

    await waitFor(() => {
      expect(screen.getByTestId("location")).toHaveTextContent("/en/demo");
    });
  });

  it("sets localized metadata, canonical, and language alternates", async () => {
    renderAt("/en/technology");

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("en");
      expect(document.title).toBe("Technology | Agent Flow");
      expect(
        document.querySelector<HTMLMetaElement>("meta[name='description']")?.content
      ).toBe(
        "Agent Flow helps enterprises build, orchestrate, and operate reliable AI applications."
      );
    });

    const canonical = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    const english = document.querySelector<HTMLLinkElement>(
      "link[rel='alternate'][hreflang='en']"
    );
    const chinese = document.querySelector<HTMLLinkElement>(
      "link[rel='alternate'][hreflang='zh-CN']"
    );

    expect(canonical?.href).toBe("http://localhost:3000/en/technology");
    expect(english?.href).toBe("http://localhost:3000/en/technology");
    expect(chinese?.href).toBe("http://localhost:3000/zh/technology");
  });

  it("sets the Simplified Chinese document language", async () => {
    renderAt("/zh");

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("zh-CN");
      expect(document.title).toBe("Agent Flow | 企业 AI 应用平台");
    });
  });
});
