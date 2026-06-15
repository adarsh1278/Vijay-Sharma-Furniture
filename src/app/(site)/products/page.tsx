import { productRepository } from "@/lib/products/repository";
import { ProductCard } from "@/components/site/product-card";
import { CategoryFilter } from "@/components/site/category-filter";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams
}: {
  searchParams: { category?: string };
}) {
  const active = searchParams.category;
  const categories = await productRepository.categories();
  const visible = await productRepository.listPublished(active);

  return (
    <div className="shell py-16">
      <p className="eyebrow">The Collection</p>
      <h1 className="mt-2 font-display text-5xl text-ink">Furniture for every room</h1>
      <p className="mt-4 text-bark max-w-lg">
        Each piece is built in solid wood and finished by hand. Tap any item to see its details and message
        us on WhatsApp.
      </p>

      <div className="mt-10">
        <CategoryFilter categories={categories} active={active} />
      </div>

      {visible.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-bark">No pieces here yet. Please check back soon.</p>
      )}
    </div>
  );
}
