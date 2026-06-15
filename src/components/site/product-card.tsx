import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products/types";
import { formatPrice } from "@/lib/utils";

function cover(product: Product): string {
  return product.images[0]?.url ?? "https://res.cloudinary.com/demo/image/upload/sample.jpg";
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-line/40">
        <Image
          src={cover(product)}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-4">
        <p className="eyebrow">{product.category}</p>
        <h3 className="mt-1 font-display text-lg text-ink group-hover:text-brass transition-colors">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-bark">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
    </Link>
  );
}
