import type { Product } from "@/lib/products/types";
import { publicConfig } from "@/lib/config";
import { formatPrice } from "@/lib/utils";

export interface OrderRequest {
  product: Product;
  quantity: number;
  intent: "order" | "buy";
}

export interface OrderChannel {
  buildLink(request: OrderRequest): string;
}

function composeMessage(request: OrderRequest): string {
  const { product, quantity, intent } = request;
  const heading =
    intent === "buy"
      ? "I want to buy this furniture piece:"
      : "I would like to enquire about this furniture piece:";

  const lines = [
    `Namaste ${publicConfig.shopName},`,
    "",
    heading,
    "",
    `Product: ${product.name}`,
    `Category: ${product.category}`,
    `Quantity: ${quantity}`,
    `Price shown: ${formatPrice(product.price, product.currency)}`,
    ""
  ];

  product.properties.forEach((property) => {
    lines.push(`${property.label}: ${property.value}`);
  });

  lines.push("");
  lines.push("Please share availability and final price. Thank you.");

  return lines.join("\n");
}

class WhatsAppOrderChannel implements OrderChannel {
  private readonly phone: string;

  constructor(phone: string) {
    this.phone = phone;
  }

  buildLink(request: OrderRequest): string {
    const text = encodeURIComponent(composeMessage(request));
    return `https://wa.me/${this.phone}?text=${text}`;
  }
}

export const orderChannel: OrderChannel = new WhatsAppOrderChannel(publicConfig.whatsappNumber);
