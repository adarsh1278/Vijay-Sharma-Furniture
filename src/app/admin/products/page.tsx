import Link from "next/link";
import Image from "next/image";
import { Plus, Pencil } from "lucide-react";
import { productRepository } from "@/lib/products/repository";
import { formatPrice } from "@/lib/utils";
import { DeleteProductButton } from "@/components/admin/delete-product-button";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await productRepository.listAll();

  return (
    <div className="admin-shell py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-ink">Products</h1>
          <p className="mt-1 text-sm text-slate">{products.length} items in your catalog.</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-lg bg-ink text-paper px-5 py-2.5 text-sm font-medium hover:bg-bark transition-colors"
        >
          <Plus size={16} />
          Add product
        </Link>
      </div>

      {products.length > 0 ? (
        <div className="mt-8 rounded-xl border border-line bg-paper overflow-hidden">
          <div className="divide-y divide-line">
            {products.map((product) => (
              <div key={product.id} className="flex items-center gap-4 px-5 py-4">
                <div className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden bg-mist">
                  {product.images[0] ? (
                    <Image src={product.images[0].url} alt={product.name} fill sizes="56px" className="object-cover" />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink truncate">{product.name}</p>
                  <p className="text-xs text-slate">
                    {product.category} · {formatPrice(product.price, product.currency)}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {product.featured && (
                    <span className="rounded-full bg-mist px-2 py-0.5 text-xs text-clay">Featured</span>
                  )}
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      product.published ? "bg-mist text-ok" : "bg-mist text-slate"
                    }`}
                  >
                    {product.published ? "Live" : "Hidden"}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-slate hover:bg-mist hover:text-ink transition-colors"
                    aria-label="Edit product"
                  >
                    <Pencil size={16} />
                  </Link>
                  <DeleteProductButton id={product.id} name={product.name} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-line bg-paper py-16 text-center">
          <p className="text-sm text-slate">No products yet.</p>
          <Link
            href="/admin/products/new"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-ink text-paper px-5 py-2.5 text-sm font-medium hover:bg-bark transition-colors"
          >
            <Plus size={16} />
            Add your first product
          </Link>
        </div>
      )}
    </div>
  );
}
