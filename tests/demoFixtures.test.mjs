import test from "node:test";
import assert from "node:assert/strict";
import { generateDemoFixtures } from "../scripts/generate-demo-fixtures.mjs";
test("demo fixtures deterministic, synthetic and cover availability and lifecycle", () => {
  const fixtures = generateDemoFixtures();
  assert.deepEqual(fixtures, generateDemoFixtures());
  assert.equal(fixtures.environment, "SYNTHETIC_DEVELOPMENT_ONLY");
  assert.equal(
    fixtures.accounts.some((x) => x.role === "ADMIN"),
    true,
  );
  assert.equal(
    fixtures.providers.some((x) => x.availabilityStatus === "OFFLINE"),
    true,
  );
  assert.equal(fixtures.bookingScenario.steps.at(-1), "REVIEW");
  assert.ok(!JSON.stringify(fixtures).includes("@"));
});
