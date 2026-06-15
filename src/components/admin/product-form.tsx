"use client";

import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { ImageUploader } from "./image-uploader";
import { PropertyEditor } from "./property-editor";
import type { Product, ProductImage, ProductProperty } from "@/lib/products/types";
import type { ProductActionState } from "@/lib/actions/products";

interface ProductFormProps {
  action: (prev: ProductActionState, formData: FormData) => Promise<ProductActionState>;
  categories: string[];
  product?: Product;
}

const initialState: ProductActionState = {};

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-ink text-paper px-6 py-2.5 text-sm font-medium hover:bg-bark transition-colors disabled:opacity-60"
    >
      {pending ? "Saving..." : "Save product"}
    </button>
  );
}

export function ProductForm({ action, categories, product }: ProductFormProps) {
  const router = useRouter();
  const [images, setImages] = useState<ProductImage[]>(product?.images ?? []);
  const [properties, setProperties] = useState<ProductProperty[]>(product?.properties ?? []);

  const [state, formAction] = useFormState(
    async (prev: ProductActionState, formData: FormData) => {
      formData.set("images", JSON.stringify(images));
      formData.set("properties", JSON.stringify(properties.filter((p) => p.label && p.value)));
      const result = await action(prev, formData);
      if (result.success) {
        router.push("/admin/products");
        router.refresh();
      }
      return result;
    },
    initialState
  );

  return (
    <form action={formAction} className="space-y-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-line bg-paper p-6 space-y-4">
            <div>
              <label htmlFor="name" className="field-label">
                Product name
              </label>
              <input
                id="name"
                name="name"
                defaultValue={product?.name}
                className="field-input"
                placeholder="Sagwan Classic Platform Bed"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="category" className="field-label">
                  Category
                </label>
                <input
                  id="category"
                  name="category"
                  defaultValue={product?.category}
                  list="category-options"
                  className="field-input"
                  placeholder="Beds"
                />
                <datalist id="category-options">
                  {categories.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </div>
              <div>
                <label htmlFor="price" className="field-label">
                  Price (₹)
                </label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  defaultValue={product?.price}
                  className="field-input"
                  placeholder="48000"
                />
              </div>
            </div>

            <div>
              <label htmlFor="shortDescription" className="field-label">
                Short description
              </label>
              <input
                id="shortDescription"
                name="shortDescription"
                defaultValue={product?.shortDescription}
                className="field-input"
                placeholder="Solid Teak king bed with hand-finished headboard."
              />
            </div>

            <div>
              <label htmlFor="description" className="field-label">
                Full description
              </label>
              <textarea
                id="description"
                name="description"
                defaultValue={product?.description}
                rows={5}
                className="field-input resize-y"
                placeholder="Describe the wood, the build, and what makes this piece special."
              />
            </div>
          </div>

          <div className="rounded-xl border border-line bg-paper p-6">
            <h3 className="font-medium text-ink mb-1">Details</h3>
            <p className="text-sm text-slate mb-4">Add specifications as label and detail pairs.</p>
            <PropertyEditor value={properties} onChange={setProperties} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-line bg-paper p-6">
            <h3 className="font-medium text-ink mb-4">Photos</h3>
            <ImageUploader value={images} onChange={setImages} />
          </div>

          <div className="rounded-xl border border-line bg-paper p-6 space-y-3">
            <h3 className="font-medium text-ink">Visibility</h3>
            <label className="flex items-center gap-3 text-sm text-bark">
              <input
                type="checkbox"
                name="published"
                value="true"
                defaultChecked={product ? product.published : true}
                className="h-4 w-4 accent-ink"
              />
              Published on shop
            </label>
            <label className="flex items-center gap-3 text-sm text-bark">
              <input
                type="checkbox"
                name="featured"
                value="true"
                defaultChecked={product?.featured ?? false}
                className="h-4 w-4 accent-ink"
              />
              Feature on home page
            </label>
            <input type="hidden" name="currency" value="INR" />
          </div>
        </div>
      </div>

      {state.error && <p className="text-sm text-danger">{state.error}</p>}

      <div className="flex items-center gap-3">
        <SaveButton />
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-line px-6 py-2.5 text-sm font-medium text-slate hover:border-ink hover:text-ink transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
