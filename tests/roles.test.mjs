import test from "node:test";
import assert from "node:assert/strict";
import { workspaceRole, roleHome } from "../src/lib/roles.ts";
test("Cognito groups, not profile preference, determine web workspace", () => {
  assert.equal(workspaceRole(["CUSTOMER"], "PROVIDER"), "CUSTOMER");
  assert.equal(workspaceRole(["ADMIN", "CUSTOMER"], "CUSTOMER"), "ADMIN");
  assert.equal(workspaceRole(["PROVIDER", "CUSTOMER"], "CUSTOMER"), "CUSTOMER");
  assert.equal(workspaceRole([], "ADMIN"), null);
  assert.equal(roleHome("PROVIDER"), "/provider");
});
