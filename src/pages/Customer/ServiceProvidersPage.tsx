import { useMemo, useState } from "react";
import ServiceProviderHeader from "../../components/Pages/CUSTOMER/ServiceProvider/ServiceProviderHeader";
import ServiceProviderBar from "../../components/Pages/CUSTOMER/ServiceProvider/ServiceProviderBar";
import ServiceProviderListing from "../../components/Pages/CUSTOMER/ServiceProvider/ServiceProviderListing";
import { useListProviderServices } from "@/data/CUSTOMER/CustomerQueries";
import ServiceProvidersPageSkeleton from "./CustomerSkeleton/ServiceProvidersPageSkeleton";
import { useCurrentUser } from "@/context/UserContext";
import { useCustomerFavourites } from "@/data/CUSTOMER/CustomerQueries";
import { useToggleCustomerFavourite } from "@/data/CUSTOMER/CustomerMutation";

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function ServiceProvidersPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [availableOnly, setAvailableOnly] = useState(false);
  const { currentUser } = useCurrentUser();
  const { data, isLoading, error, refetch } = useListProviderServices(
    currentUser?.id,
  );
  const favouritesQuery = useCustomerFavourites(currentUser?.id);
  const toggleFavourite = useToggleCustomerFavourite();
  const toggleSaved = (serviceId: string) => {
    if (currentUser?.id)
      void toggleFavourite.mutate({
        userId: currentUser.id,
        providerService: serviceId,
      });
  };

  const favouriteProviderIds = useMemo(
    () => new Set((favouritesQuery.data ?? []).map(({ id }) => id)),
    [favouritesQuery.data],
  );

  const providers = useMemo(
    () =>
      (data ?? [])
        .filter(
          (service) =>
            service !== null &&
            service.isActive &&
            service.provider?.verificationStatus === "APPROVED",
        )
        .map((service) => {
          const provider = service.provider;
          const name = provider?.businessName || "NearFix provider";

          return {
            ...service,
            name,
            description:
              service.description ||
              "Contact this provider for service details.",
            serviceArea: provider?.serviceArea || "Service area not provided",
            startingPrice: service.price,
            initials: getInitials(name) || "NF",
            verified: provider?.verificationStatus === "APPROVED",
            available: provider?.availabilityStatus === "ONLINE",
          };
        }),
    [data],
  );

  const categories = useMemo(
    () => [
      "All categories",
      ...new Set(providers.map(({ category }) => category)),
    ],
    [providers],
  );

  const filteredProviders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return providers.filter((provider) => {
      const matchesCategory =
        category === "All categories" || provider.category === category;
      const matchesSearch =
        !query ||
        [
          provider.name,
          provider.category,
          provider.description,
          provider.serviceArea,
        ].some((value) => value.toLowerCase().includes(query));

      return (
        matchesCategory &&
        matchesSearch &&
        (!availableOnly || provider.available)
      );
    });
  }, [availableOnly, category, providers, search]);

  if (error)
    return (
      <div role="alert" className="rounded-xl border border-line p-5">
        <p>{error.message}</p>
        <button className="underline" onClick={() => void refetch()}>
          Retry
        </button>
      </div>
    );
  if (isLoading) return <ServiceProvidersPageSkeleton />;

  return (
    <section className="mx-auto max-w-[1280px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <ServiceProviderHeader providerCount={filteredProviders.length} />

      <ServiceProviderBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
        availableOnly={availableOnly}
        setAvailableOnly={setAvailableOnly}
      />

      <ServiceProviderListing
        filteredProviders={filteredProviders}
        favouriteProviderIds={favouriteProviderIds}
        onToggleFavourite={toggleSaved}
      />
    </section>
  );
}
