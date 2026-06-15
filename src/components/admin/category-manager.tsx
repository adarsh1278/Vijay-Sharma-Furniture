"use client";

import { useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { useTransition } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import type { Category } from "@/lib/products/types";
import {
  createCategoryAction,
  deleteCategoryAction,
  type CategoryActionState
} from "@/lib/actions/categories";

const initialState: CategoryActionState = {};

function AddButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-lg bg-ink text-paper px-5 py-2.5 text-sm font-medium hover:bg-bark transition-colors disabled:opacity-60"
    >
      {pending ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
      Add category
    </button>
  );
}

function CategoryRow({ category }: { category: Category }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex items-center justify-between px-5 py-3.5">
      <div>
        <p className="text-sm font-medium text-ink">{category.name}</p>
        {category.description && <p className="text-xs text-slate">{category.description}</p>}
      </div>
      <button
        onClick={() => startTransition(async () => { await deleteCategoryAction(category.id); })}
        disabled={pending}
        className="flex h-8 w-8 items-center justify-center rounded-md text-slate hover:bg-mist hover:text-danger transition-colors disabled:opacity-60"
        aria-label="Delete category"
      >
        {pending ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
      </button>
    </div>
  );
}

export function CategoryManager({ categories }: { categories: Category[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useFormState(
    async (prev: CategoryActionState, formData: FormData) => {
      const result = await createCategoryAction(prev, formData);
      if (result.success) {
        formRef.current?.reset();
      }
      return result;
    },
    initialState
  );

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <form ref={formRef} action={formAction} className="rounded-xl border border-line bg-paper p-6 space-y-4 h-fit">
        <div>
          <label htmlFor="name" className="field-label">
            Category name
          </label>
          <input id="name" name="name" className="field-input" placeholder="Beds" />
        </div>
        <div>
          <label htmlFor="description" className="field-label">
            Description (optional)
          </label>
          <input id="description" name="description" className="field-input" placeholder="Wooden beds and frames" />
        </div>
        {state.error && <p className="text-sm text-danger">{state.error}</p>}
        <AddButton />
      </form>

      <div className="rounded-xl border border-line bg-paper overflow-hidden h-fit">
        {categories.length > 0 ? (
          <div className="divide-y divide-line">
            {categories.map((category) => (
              <CategoryRow key={category.id} category={category} />
            ))}
          </div>
        ) : (
          <p className="px-5 py-10 text-center text-sm text-slate">No categories yet.</p>
        )}
      </div>
    </div>
  );
}
