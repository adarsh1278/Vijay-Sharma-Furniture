import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { productRepository } from "@/lib/products/repository";
import { formatPrice } from "@/lib/utils";
import { ProductGallery } from "@/components/site/product-gallery";
import { OrderAction } from "@/components/site/order-action";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await productRepository.getBySlug(params.slug);

  if (!product || !product.published) {
    notFound();
  }

  return (
    <div className="shell py-12">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-bark hover:text-brass transition-colors"
      >
        <ArrowLeft size={16} />
        Back to collection
      </Link>

      <div className="mt-8 grid md:grid-cols-2 gap-12 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <p className="eyebrow">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl text-ink">{product.name}</h1>
          <p className="mt-4 text-2xl font-medium text-bark">
            {formatPrice(product.price, product.currency)}
          </p>
          {product.description && (
            <p className="mt-6 text-bark leading-relaxed">{product.description}</p>
          )}

          {product.properties.length > 0 && (
            <div className="mt-8 border-t border-line">
              <dl className="divide-y divide-line">
                {product.properties.map((property) => (
                  <div key={property.label} className="flex justify-between py-3">
                    <dt className="text-sm text-bark/70">{property.label}</dt>
                    <dd className="text-sm font-medium text-ink">{property.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <OrderAction product={product} />
        </div>
      </div>
    </div>
  );
}
