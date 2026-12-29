import { expect, test } from "bun:test";
import { extractHeadings } from "./headings";

test("lists second-level headings and ignores code", () => {
  const body = "## Rule #1: Use `GET`\n### Deeper\n```md\n## Not this\n```\r\n## Recap  \r\n";
  expect(extractHeadings(body)).toEqual([
    { id: "rule-1-use-get", title: "Rule #1: Use GET" },
    { id: "recap", title: "Recap" },
  ]);
});
