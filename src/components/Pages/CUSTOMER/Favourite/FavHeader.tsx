import { Heart } from "lucide-react";
import CustomerPageHeader from "../Shared/CustomerPageHeader";
import type { CustomerFavourite } from "@/data/CUSTOMER/CustomerServices";



interface FavHeaderProps {
  favourites: CustomerFavourite[];
}

export default function FavHeader({ favourites }: FavHeaderProps) {
  return (
    <CustomerPageHeader
      icon={<Heart size={16} />}
      eyebrow="Your shortlist"
      title="Favourite services"
      description="Keep your go-to local professionals close at hand."
      summary={
        <span className="self-start rounded-xl border border-line bg-panel-soft px-3 py-2 text-sm text-[var(--muted)] sm:self-auto">
          {favourites.length} saved{" "}
          {favourites.length === 1 ? "provider" : "providers"}
        </span>
      }
    />
  );
}
