"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductImage } from "@/lib/products/types";
import { cn } from "@/lib/utils";

const fallback = "https://res.cloudinary.com/demo/image/upload/sample.jpg";

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const list = images.length > 0 ? images : [{ publicId: "sample", url: fallback }];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-xl bg-line/40">
        <Image
          src={list[active]?.url ?? fallback}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </div>
      {list.length > 1 && (
        <div className="mt-4 flex gap-3 flex-wrap">
          {list.map((image, index) => (
            <button
              key={image.publicId}
              onClick={() => setActive(index)}
              className={cn(
                "relative aspect-square w-20 overflow-hidden rounded-lg bg-line/40 border-2 transition-colors",
                active === index ? "border-ink" : "border-transparent hover:border-line"
              )}
            >
              <Image
                src={image.url}
                alt={`${name} view ${index + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
