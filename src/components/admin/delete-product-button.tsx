"use client";

import { useState, useTransition } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { deleteProductAction } from "@/lib/actions/products";

export function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      await deleteProductAction(id);
    });
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={handleDelete}
          disabled={pending}
          className="inline-flex items-center gap-1 rounded-md bg-danger text-paper px-2.5 py-1.5 text-xs font-medium disabled:opacity-60"
        >
          {pending ? <Loader2 size={12} className="animate-spin" /> : null}
          Delete {name.length > 16 ? "this" : name}
        </button>
        <button
          onClick={() => setConfirming(false)}
          disabled={pending}
          className="rounded-md border border-line px-2.5 py-1.5 text-xs font-medium text-slate"
        >
          Keep
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="flex h-8 w-8 items-center justify-center rounded-md text-slate hover:bg-mist hover:text-danger transition-colors"
      aria-label="Delete product"
    >
      <Trash2 size={16} />
    </button>
  );
}
