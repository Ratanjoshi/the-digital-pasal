import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/Shared";
import { ProductListing, validateListingSearch } from "@/components/product/ProductListing";

export const Route = createFileRoute("/shop")({
  validateSearch: validateListingSearch,
  head: () => ({
    meta: [
      { title: "Shop All Products | The Digital Pasal" },
      {
        name: "description",
        content:
          "Browse and filter quality electronics, fashion, home, beauty, sports and accessories with prices in NPR.",
      },
      { property: "og:title", content: "Shop All Products | The Digital Pasal" },
      {
        property: "og:description",
        content: "Find your next everyday favourite across six carefully selected categories.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const title = search.deals
    ? "Special Offers"
    : search.newArrival
      ? "New Arrivals"
      : search.bestSeller
        ? "Best Sellers"
        : "Shop All Products";
  return (
    <>
      <PageHeader
        title={title}
        description="Search, compare and filter our complete mock catalogue. All prices are shown in Nepali rupees."
      />
      <ProductListing
        search={search}
        onChange={(patch) =>
          void navigate({
            to: "/shop",
            search: (previous) => validateListingSearch({ ...previous, ...patch }),
            replace: true,
            resetScroll: false,
          })
        }
      />
    </>
  );
}
