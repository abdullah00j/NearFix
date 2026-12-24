import test from "node:test";
import assert from "node:assert/strict";
import { prepareServiceRequest } from "../src/lib/requestHelper.ts";
test("request helper creates a summary from supplied facts without invented diagnosis", () => {
  const result = prepareServiceRequest({
    service: "Plumbing",
    problem: "The sink is leaking",
    area: "Example area",
    urgency: "Today",
    accessNotes: "",
  });
  assert.equal(
    result,
    "Service: Plumbing\nIssue: The sink is leaking\nArea: Example area\nTiming: Today",
  );
  assert.throws(() =>
    prepareServiceRequest({
      service: "",
      problem: "short",
      area: "",
      urgency: "Flexible",
      accessNotes: "",
    }),
  );
});
