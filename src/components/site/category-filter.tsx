"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export function CategoryFilter({ categories, active }: { categories: string[]; active?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href="/products"
        className={cn(
          "rounded-full border px-5 py-2 text-sm font-medium transition-colors",
          !active ? "border-ink bg-ink text-paper" : "border-line text-bark hover:border-ink"
        )}
      >
        All
      </Link>
      {categories.map((category) => (
        <Link
          key={category}
          href={`/products?category=${encodeURIComponent(category)}`}
          className={cn(
            "rounded-full border px-5 py-2 text-sm font-medium transition-colors",
            active === category ? "border-ink bg-ink text-paper" : "border-line text-bark hover:border-ink"
          )}
        >
          {category}
        </Link>
      ))}
    </div>
  );
}
