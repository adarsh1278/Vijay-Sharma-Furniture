"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/credentials";
import { categoryRepository } from "@/lib/products/category-repository";
import { categoryInputSchema } from "@/lib/products/schema";

export interface CategoryActionState {
  error?: string;
  success?: boolean;
}

export async function createCategoryAction(
  _prev: CategoryActionState,
  formData: FormData
): Promise<CategoryActionState> {
  try {
    await requireSession();
    const parsed = categoryInputSchema.safeParse({
      name: String(formData.get("name") ?? ""),
      description: String(formData.get("description") ?? "")
    });
    if (!parsed.success) {
      return { error: parsed.error.issues[0]?.message ?? "Invalid category." };
    }
    await categoryRepository.create(parsed.data.name, parsed.data.description);
    revalidatePath("/admin/categories");
    revalidatePath("/products");
    return { success: true };
  } catch {
    return { error: "Could not save the category." };
  }
}

export async function deleteCategoryAction(id: string): Promise<void> {
  await requireSession();
  await categoryRepository.remove(id);
  revalidatePath("/admin/categories");
}
