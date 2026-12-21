import { defineFunction } from "@aws-amplify/backend";

export const recordAdminAuditLog = defineFunction({
  name: "recordAdminAuditLog",
  resourceGroupName: "data",
});
