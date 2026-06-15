import { categoryRepository } from "@/lib/products/category-repository";
import { CategoryManager } from "@/components/admin/category-manager";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await categoryRepository.list();

  return (
    <div className="admin-shell py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-ink">Categories</h1>
        <p className="mt-1 text-sm text-slate">Organize your products into groups.</p>
      </div>
      <CategoryManager categories={categories} />
    </div>
  );
}
