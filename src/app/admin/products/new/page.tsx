import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { productRepository } from "@/lib/products/repository";
import { createProductAction } from "@/lib/actions/products";
import { ProductForm } from "@/components/admin/product-form";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const categories = await productRepository.categories();

  return (
    <div className="admin-shell py-10">
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate hover:text-ink transition-colors"
      >
        <ArrowLeft size={16} />
        Back to products
      </Link>
      <h1 className="mt-4 mb-8 font-display text-3xl text-ink">Add product</h1>
      <ProductForm action={createProductAction} categories={categories} />
    </div>
  );
}
