"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/credentials";
import { productRepository } from "@/lib/products/repository";
import { productInputSchema } from "@/lib/products/schema";
import { deleteImage } from "@/lib/cloudinary/service";
import type { ProductImage, ProductProperty } from "@/lib/products/types";

export interface ProductActionState {
  error?: string;
  success?: boolean;
}

function parsePayload(formData: FormData) {
  const imagesRaw = String(formData.get("images") ?? "[]");
  const propertiesRaw = String(formData.get("properties") ?? "[]");

  const images = JSON.parse(imagesRaw) as ProductImage[];
  const properties = JSON.parse(propertiesRaw) as ProductProperty[];

  return {
    name: String(formData.get("name") ?? ""),
    category: String(formData.get("category") ?? ""),
    price: Number(formData.get("price") ?? 0),
    currency: String(formData.get("currency") ?? "INR"),
    shortDescription: String(formData.get("shortDescription") ?? ""),
    description: String(formData.get("description") ?? ""),
    images,
    properties,
    featured: formData.get("featured") === "on" || formData.get("featured") === "true",
    published: formData.get("published") === "on" || formData.get("published") === "true"
  };
}

function refresh() {
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin");
  revalidatePath("/admin/products");
}

export async function createProductAction(
  _prev: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  try {
    await requireSession();
    const parsed = productInputSchema.safeParse(parsePayload(formData));
    if (!parsed.success) {
      return { error: parsed.error.issues[0]?.message ?? "Invalid product data." };
    }
    await productRepository.create(parsed.data);
    refresh();
    return { success: true };
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return { error: "Your session expired. Sign in again." };
    }
    return { error: "Could not save the product. Try again." };
  }
}

export async function updateProductAction(
  id: string,
  _prev: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  try {
    await requireSession();
    const parsed = productInputSchema.safeParse(parsePayload(formData));
    if (!parsed.success) {
      return { error: parsed.error.issues[0]?.message ?? "Invalid product data." };
    }
    await productRepository.update(id, parsed.data);
    refresh();
    return { success: true };
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return { error: "Your session expired. Sign in again." };
    }
    return { error: "Could not update the product. Try again." };
  }
}

export async function deleteProductAction(id: string): Promise<void> {
  await requireSession();
  const product = await productRepository.getById(id);
  if (product) {
    await Promise.all(product.images.map((image) => deleteImage(image.publicId).catch(() => undefined)));
    await productRepository.remove(id);
  }
  refresh();
}
