"use client";

import { useState } from "react";
import { Minus, Plus, MessageCircle } from "lucide-react";
import type { Product } from "@/lib/products/types";
import { orderChannel } from "@/lib/order/channel";

export function OrderAction({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);

  function decrease() {
    setQuantity((value) => Math.max(1, value - 1));
  }

  function increase() {
    setQuantity((value) => Math.min(99, value + 1));
  }

  function logEnquiry(intent: "order" | "buy") {
    const payload = JSON.stringify({ productId: product.id, productName: product.name, quantity, intent });
    const blob = new Blob([payload], { type: "application/json" });
    navigator.sendBeacon("/api/enquiry", blob);
  }

  function openWhatsApp(intent: "order" | "buy") {
    logEnquiry(intent);
    const link = orderChannel.buildLink({ product, quantity, intent });
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="mt-8">
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-bark">Quantity</span>
        <div className="flex items-center border border-line rounded-full">
          <button
            onClick={decrease}
            aria-label="Decrease quantity"
            className="p-2 text-bark hover:text-brass transition-colors"
          >
            <Minus size={16} />
          </button>
          <span className="w-10 text-center text-sm font-medium">{quantity}</span>
          <button
            onClick={increase}
            aria-label="Increase quantity"
            className="p-2 text-bark hover:text-brass transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => openWhatsApp("buy")}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-paper px-8 py-3.5 text-sm font-medium hover:bg-bark transition-colors"
        >
          <MessageCircle size={18} />
          Buy on WhatsApp
        </button>
        <button
          onClick={() => openWhatsApp("order")}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink text-ink px-8 py-3.5 text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
        >
          Add to Order
        </button>
      </div>

      <p className="mt-4 text-xs text-bark/60">
        Both buttons open WhatsApp with the product details filled in. Final price is confirmed by the shop.
      </p>
    </div>
  );
}
