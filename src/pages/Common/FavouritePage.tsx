import { useEffect, useMemo, useRef, useState } from "react";
import FavHeader from "../../components/Pages/CUSTOMER/Favourite/FavHeader";
import FavBar from "../../components/Pages/CUSTOMER/Favourite/FavBar";
import FavListing from "../../components/Pages/CUSTOMER/Favourite/FavListing";
import Loader from "../../components/common/Loader";
import { useCurrentUser } from "@/context/UserContext";
import { useCustomerFavourites } from "@/data/CUSTOMER/CustomerQueries";
import { useToggleCustomerFavourite } from "@/data/CUSTOMER/CustomerMutation";

export default function FavouritePage() {
  const { currentUser } = useCurrentUser();
  const favouritesQuery = useCustomerFavourites(currentUser?.id);
  console.log("favouritesQuery.data", favouritesQuery.data);
  const [Favourites, setFavourites] = useState(favouritesQuery.data ?? []);
  const toggleFavourite = useToggleCustomerFavourite();
  // const favourites = useMemo(
  //   () => Favourites ?? [],
  //   [favouritesQuery.data],
  // );
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All services");

  const hasInitialized = useRef(false);

  useEffect(() => {
    if (
      favouritesQuery.data !== undefined &&
      !hasInitialized.current
    ) {
      setFavourites(favouritesQuery.data);
      hasInitialized.current = true;
    }
  }, [favouritesQuery.data]);

  const categories = useMemo(
    () => [
      "All services",
      ...new Set(Favourites.map(({ category }) => category)),
    ],
    [Favourites],
  );

  const filteredFavourites = useMemo(() => {
    const query = search.trim().toLowerCase();

    return Favourites.filter((provider) => {
      const matchesCategory =
        activeCategory === "All services" ||
        provider.category === activeCategory;
      const matchesSearch =
        !query ||
        [
          provider.provider?.businessName,
          provider.category,
          provider.description,
          provider.provider?.serviceArea,
        ].some((value) => value?.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, Favourites, search]);


// console.log("favouritesQuery.data", favouritesQuery.data)

  const removeFavourite = (providerId: string) => {
    setFavourites((prevFavourites) =>
      prevFavourites.filter((favourite) => favourite.id !== providerId),
    );
    if (currentUser?.id)
      void toggleFavourite.mutate({
        userId: currentUser.id,
        providerService: providerId,
      });
  };

  return (
    <section className="mx-auto max-w-[1280px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <FavHeader favourites={Favourites} />
      <FavBar
        activeCategory={activeCategory}
        categories={categories}
        setActiveCategory={setActiveCategory}
        search={search}
        setSearch={setSearch}
      />

      {favouritesQuery.isLoading ? (
        <Loader label="Loading favourites..." />
      ) : (
        <FavListing
          filteredFavourites={filteredFavourites}
          favourites={Favourites}
          onRemoveFavourite={removeFavourite}
        />
      )}
    </section>
  );
}
