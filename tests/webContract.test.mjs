import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const operations = (source) =>
  [
    ...source.matchAll(
      /\b(query|mutation)\s+\w+\s*(?:\([^{}]*?\))?\s*\{\s*(\w+)\s*[(\{]/gs,
    ),
  ].map((m) => `${m[1]} ${m[2]}`);
test("development adapter uses operation roots in the current checked-in web codegen", () => {
  const schema = new Set(
    operations(
      ["queries.ts", "mutations.ts"]
        .map((file) =>
          fs.readFileSync(
            new URL(`../src/graphql/${file}`, import.meta.url),
            "utf8",
          ),
        )
        .join("\n"),
    ),
  );
  const adapter = operations(
    fs.readFileSync(
      new URL("../src/data/BOOKING/NearFixCommand.ts", import.meta.url),
      "utf8",
    ),
  );
  assert.ok(adapter.length >= 12);
  assert.deepEqual(
    [...new Set(adapter)].filter((x) => !schema.has(x)),
    [],
  );
});
