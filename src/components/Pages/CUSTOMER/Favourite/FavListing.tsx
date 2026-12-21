import { Heart } from "lucide-react";
import ProviderCard from "../../../common/ProviderCard";
import type { CustomerFavourite } from "@/data/CUSTOMER/CustomerServices";

interface FavListingProps {
  filteredFavourites: CustomerFavourite[];
  favourites: CustomerFavourite[];
  onRemoveFavourite: (id: string) => void;
}

function getInitials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "NF"
  );
}

export default function FavListing({
  filteredFavourites,
  favourites,
  onRemoveFavourite,
}: FavListingProps) {
  return (
    <>
      {filteredFavourites.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-line bg-[var(--panel)] px-5 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-panel-soft text-primary">
            <Heart size={22} />
          </span>
          <h2 className="mt-4 font-semibold">
            {favourites.length === 0
              ? "No favourite providers yet"
              : "No matching favourites"}
          </h2>
          <p className="mt-2 max-w-md text-sm text-[var(--muted)]">
            {favourites.length === 0
              ? "Save providers you like and they’ll be easy to find here."
              : "Try a different search or select another service category."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredFavourites.map((favourite) => {
            const name =
              favourite.provider?.businessName || "NearFix provider";

            return (
              <ProviderCard
                key={favourite.id}
                id={favourite.provider?.id ?? favourite.providerId}
                listingId={favourite.id}
                name={name}
                category={favourite.category}
                description={favourite.description}
                location={
                  favourite.provider?.serviceArea ||
                  "Service area not provided"
                }
                startingPrice={favourite.price}
                verified={
                  favourite.provider?.verificationStatus === "APPROVED"
                }
                available={
                  favourite.provider?.availabilityStatus === "ONLINE"
                }
                initials={getInitials(name)}
                image={favourite.imageUrl}
                liked
                onLikeToggle={() => onRemoveFavourite(favourite.id)}
              />
            );
          })}
        </div>
      )}
    </>
  );
}
