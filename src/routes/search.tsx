import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/Shared";
import { ProductListing, validateListingSearch } from "@/components/product/ProductListing";

export const Route = createFileRoute("/search")({
  validateSearch: validateListingSearch,
  head: () => ({
    meta: [
      { title: "Search Products | The Digital Pasal" },
      {
        name: "description",
        content: "Search products, brands and categories at The Digital Pasal.",
      },
      { property: "og:title", content: "Search Products | The Digital Pasal" },
      { property: "og:description", content: "Search the complete Digital Pasal mock catalogue." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHeader
        title={search.q ? `Results for “${search.q}”` : "Search Products"}
        description="Search matches product names, descriptions, brands and categories."
      />
      <ProductListing
        search={search}
        onChange={(patch) =>
          void navigate({
            to: "/search",
            search: (previous) => validateListingSearch({ ...previous, ...patch }),
            replace: true,
            resetScroll: false,
          })
        }
      />
    </>
  );
}
