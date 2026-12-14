import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, EmptyState } from "@/components/common/Shared";
import { ProductListing, validateListingSearch } from "@/components/product/ProductListing";
import { getCategory } from "@/data/catalog";

export const Route = createFileRoute("/category/$slug")({
  validateSearch: validateListingSearch,
  head: ({ params }) => {
    const category = getCategory(params.slug);
    const title = category
      ? `Shop ${category.name} | The Digital Pasal`
      : "Category Not Found | The Digital Pasal";
    const description = category?.description ?? "Browse The Digital Pasal categories.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const category = getCategory(slug);
  if (!category)
    return (
      <div className="py-16">
        <EmptyState
          title="Category not found"
          description="This category does not exist. Explore the complete catalogue instead."
        />
      </div>
    );
  return (
    <>
      <PageHeader
        title={category.name}
        description={category.description}
        crumbs={[{ label: "Shop", to: "/shop" }, { label: category.name }]}
      />
      <ProductListing
        search={search}
        lockedCategory={slug}
        onChange={(patch) =>
          void navigate({
            to: "/category/$slug",
            params: { slug },
            search: (previous) => validateListingSearch({ ...previous, ...patch }),
            replace: true,
            resetScroll: false,
          })
        }
      />
    </>
  );
}
