// Synthetic data for a rehearsal only. Does not authenticate, call AWS or write a database.
export function generateDemoFixtures() {
  return {
    environment: "SYNTHETIC_DEVELOPMENT_ONLY",
    notes:
      "Replace role aliases with separately authorized test identities. Never use real CNIC, phone, address or payment details.",
    accounts: [
      { alias: "demo-customer", role: "CUSTOMER", name: "Demo Customer" },
      { alias: "demo-provider", role: "PROVIDER", name: "Demo Provider" },
      { alias: "demo-admin", role: "ADMIN", name: "Demo Admin" },
      {
        alias: "demo-unrelated",
        role: "CUSTOMER",
        name: "Demo Unrelated Account",
      },
    ],
    categories: [
      { name: "Plumbing", isActive: true },
      { name: "Electrical", isActive: true },
      { name: "Cleaning", isActive: true },
    ],
    providers: [
      {
        alias: "demo-provider",
        businessName: "Example Plumbing Services",
        serviceArea: "Demo Area A",
        verificationStatus: "APPROVED",
        availabilityStatus: "ONLINE",
      },
      {
        alias: "demo-offline-provider",
        businessName: "Example Offline Services",
        serviceArea: "Demo Area A",
        verificationStatus: "APPROVED",
        availabilityStatus: "OFFLINE",
      },
      {
        alias: "demo-outside-provider",
        businessName: "Example Outside Services",
        serviceArea: "Demo Area B",
        verificationStatus: "APPROVED",
        availabilityStatus: "ONLINE",
      },
    ],
    services: [
      {
        providerAlias: "demo-provider",
        category: "Plumbing",
        description: "Synthetic tap repair example.",
        price: 500,
        pricingType: "PER_TASK",
        isActive: true,
      },
      {
        providerAlias: "demo-offline-provider",
        category: "Plumbing",
        description: "Unavailable demo listing.",
        price: 650,
        pricingType: "PER_TASK",
        isActive: true,
      },
      {
        providerAlias: "demo-outside-provider",
        category: "Electrical",
        description: "Different area demo listing.",
        price: 800,
        pricingType: "PER_TASK",
        isActive: true,
      },
    ],
    bookingScenario: {
      customerAlias: "demo-customer",
      providerAlias: "demo-provider",
      description: "Synthetic tap leak repair; no customer data.",
      location: "Demo Area A, synthetic location",
      price: 500,
      steps: [
        "PENDING",
        "PROPOSE",
        "APPROVE",
        "ACCEPTED",
        "ARRIVE",
        "IN_PROGRESS",
        "COMPLETED",
        "REVIEW",
      ],
      support: "Synthetic test support ticket, no real complaint.",
    },
  };
}
if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1])
  process.stdout.write(JSON.stringify(generateDemoFixtures(), null, 2) + "\n");
