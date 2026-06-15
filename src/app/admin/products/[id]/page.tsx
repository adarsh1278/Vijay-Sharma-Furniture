import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { productRepository } from "@/lib/products/repository";
import { updateProductAction, type ProductActionState } from "@/lib/actions/products";
import { ProductForm } from "@/components/admin/product-form";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const product = await productRepository.getById(params.id);

  if (!product) {
    notFound();
  }

  const categories = await productRepository.categories();

  async function action(prev: ProductActionState, formData: FormData) {
    "use server";
    return updateProductAction(params.id, prev, formData);
  }

  return (
    <div className="admin-shell py-10">
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate hover:text-ink transition-colors"
      >
        <ArrowLeft size={16} />
        Back to products
      </Link>
      <h1 className="mt-4 mb-8 font-display text-3xl text-ink">Edit product</h1>
      <ProductForm action={action} categories={categories} product={product} />
    </div>
  );
}
