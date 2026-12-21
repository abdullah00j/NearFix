import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/data";
import type { AppSyncResolverHandler } from "aws-lambda";
import type { Schema } from "../../data/resource";
import { getAmplifyDataClientConfig } from "@aws-amplify/backend/function/runtime";
import { env } from "$amplify/env/updateMyProviderProfile";

type Args = {
  businessName: string;
  serviceArea: string;
  bio?: string | null;
  experience?: string | null;
  availabilityStatus?: "ONLINE" | "OFFLINE" | "BUSY" | null;
};

const { resourceConfig, libraryOptions } =
  await getAmplifyDataClientConfig(env);
Amplify.configure(resourceConfig, libraryOptions);
const client = generateClient<Schema>();

export const handler: AppSyncResolverHandler<
  Args,
  Schema["NearFixProvider"]["type"]
> = async (event) => {
  const identity = event.identity;
  if (!identity || !("claims" in identity)) {
    throw new Error("Sign in as a provider to update your profile.");
  }
  const groupsClaim = identity.claims["cognito:groups"];
  const groups = Array.isArray(groupsClaim)
    ? groupsClaim
    : typeof groupsClaim === "string"
      ? groupsClaim.split(",")
      : [];
  if (!groups.includes("PROVIDER")) {
    throw new Error("Provider access is required.");
  }
  const userId = String(identity.claims.sub ?? "");
  if (!userId) throw new Error("Provider identity is missing a subject.");

  const businessName = event.arguments.businessName.trim();
  const serviceArea = event.arguments.serviceArea.trim();
  if (!businessName || !serviceArea) {
    throw new Error("Business name and service area are required.");
  }

  const { data: matches, errors: listErrors } =
    await client.models.NearFixProvider.list({
      filter: { userId: { eq: userId } },
      limit: 2,
      authMode: "iam",
    });
  if (listErrors?.length) {
    throw new Error(listErrors.map(({ message }) => message).join("; "));
  }
  const provider = matches?.find((item) => item !== null);
  if (!provider)
    throw new Error("Your approved provider profile was not found.");

  const { data, errors } = await client.models.NearFixProvider.update(
    {
      id: provider.id,
      businessName,
      serviceArea,
      bio: event.arguments.bio?.trim() || null,
      experience: event.arguments.experience?.trim() || null,
      ...(event.arguments.availabilityStatus
        ? { availabilityStatus: event.arguments.availabilityStatus }
        : {}),
    },
    { authMode: "iam" },
  );
  if (errors?.length) {
    throw new Error(errors.map(({ message }) => message).join("; "));
  }
  if (!data) throw new Error("Your provider profile was not updated.");
  return data;
};
