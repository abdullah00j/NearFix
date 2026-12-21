import { defineFunction } from "@aws-amplify/backend";

export const publishScheduledContent = defineFunction({
  name: "publishScheduledContent",
  schedule: "every 1m",
});
