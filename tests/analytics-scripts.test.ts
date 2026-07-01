import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const html = readFileSync(resolve("index.html"), "utf8");

function occurrences(value: string) {
  return html.split(value).length - 1;
}

it("loads Umami Cloud and Microsoft Clarity exactly once", () => {
  expect(occurrences("https://cloud.umami.is/script.js")).toBe(1);
  expect(occurrences("8e49880e-4673-46fe-97b6-59196c803482")).toBe(1);
  expect(occurrences("https://www.clarity.ms/tag/")).toBe(1);
  expect(occurrences("xffvqpx2ms")).toBe(1);
});
