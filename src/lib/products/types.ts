export interface ProductProperty {
  label: string;
  value: string;
}

export interface ProductImage {
  publicId: string;
  url: string;
  width?: number;
  height?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  properties: ProductProperty[];
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  category: string;
  price: number;
  currency: string;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  properties: ProductProperty[];
  featured: boolean;
  published: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface Enquiry {
  id: string;
  productName: string;
  quantity: number;
  intent: "order" | "buy";
  status: "new" | "contacted" | "closed";
  createdAt: string;
}
