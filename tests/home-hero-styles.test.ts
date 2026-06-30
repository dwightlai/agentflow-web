import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const styles = readFileSync(resolve("src/app/styles.css"), "utf8");

function rule(selector: string) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return styles.match(new RegExp(`${escaped}\\s*\\{([^}]+)\\}`))?.[1] ?? "";
}

it("uses a clean hero surface without table-like fact separators", () => {
  expect(rule(".home-hero")).toContain("background: var(--paper)");
  expect(rule(".hero-facts div")).not.toContain("border-right");
});
