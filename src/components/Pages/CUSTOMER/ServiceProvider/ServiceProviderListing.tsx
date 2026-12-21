import { BriefcaseBusiness } from "lucide-react";
import ProviderCard from "../../../common/ProviderCard";


type ServiceProviderListingProps = {
  id: string;
name: string;
category: string;
description: string;
serviceArea: string;
averageRating: number;
price: number;
initials: string;
available: boolean;
verified: boolean;
imageUrl: string[] | null;
reviewCount: number;
};


export default function ServiceProviderListing({
  filteredProviders,
  favouriteProviderIds,
  onToggleFavourite,
}: {
  filteredProviders: ServiceProviderListingProps[]; 
  favouriteProviderIds: Set<string>;
  onToggleFavourite: (ServiceId: string) => void;
}) {
  
  console.log("filteredProviders>>>>>>>___", filteredProviders);
  console.log("favouriteProviderIds>>>>>>>___", favouriteProviderIds);
  return (
    <>
      {filteredProviders.length === 0 ? (
        <div className="rounded-2xl border border-line bg-[var(--panel)] px-5 py-14 text-center">
          <BriefcaseBusiness className="mx-auto text-primary" size={24} />
          <h2 className="mt-3 font-semibold">No providers found</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Try a different search, category, or availability filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProviders.map((provider) => (
           <ProviderCard
           key={provider.id}
           id={provider.id}
           listingId={provider.id}
           name={provider.name}
           category={provider.category}
           description={provider.description ?? ""}
           location={provider.serviceArea ?? ""}
           rating={provider.averageRating}
           reviewCount={provider.reviewCount}
           startingPrice={provider.price}
           verified={provider.verified}
           initials={provider.initials}
           image={provider.imageUrl?.[0] ?? null}
           liked={favouriteProviderIds.has(provider.id)}
           onLikeToggle={() => onToggleFavourite(provider.id)}
         />
          ))}
        </div>
      )}
    </>
  );
}
