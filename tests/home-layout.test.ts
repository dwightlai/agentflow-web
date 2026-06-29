import { readFileSync } from "node:fs";

it("reserves mobile viewport space for the next capability section", () => {
  const css = readFileSync("src/app/styles.css", "utf8");
  const mobileRules = css.slice(css.indexOf("@media (max-width: 520px)"));

  expect(mobileRules).toMatch(
    /\.home-hero\s*\{[^}]*max-height:\s*calc\(100svh - 220px\)/
  );
});
