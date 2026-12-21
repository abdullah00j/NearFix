import { defineFunction } from "@aws-amplify/backend";

export const updateMyProviderProfile = defineFunction({
  name: "updateMyProviderProfile",
  resourceGroupName: "data",
});
