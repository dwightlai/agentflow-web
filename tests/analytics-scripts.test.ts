import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const html = readFileSync(resolve("index.html"), "utf8");

function occurrences(value: string) {
  return html.split(value).length - 1;
}

it("loads Umami Cloud and Microsoft Clarity exactly once", () => {
  expect(occurrences("https://cloud.umami.is/script.js")).toBe(1);
  expect(occurrences("c05ed66f-1ec9-43c3-873b-f8d622f7f8f0")).toBe(1);
  expect(occurrences("https://www.clarity.ms/tag/")).toBe(1);
  expect(occurrences("xih9byjb76")).toBe(1);
});
