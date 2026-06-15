import { connectToDatabase } from "@/lib/db/connect";
import { ProductModel, type ProductDocument } from "@/lib/db/models/product";
import { slugify } from "@/lib/utils";
import type { Product, ProductInput } from "./types";

export interface ProductRepository {
  listPublished(category?: string): Promise<Product[]>;
  listFeatured(): Promise<Product[]>;
  listAll(): Promise<Product[]>;
  getBySlug(slug: string): Promise<Product | null>;
  getById(id: string): Promise<Product | null>;
  create(input: ProductInput): Promise<Product>;
  update(id: string, input: ProductInput): Promise<Product | null>;
  remove(id: string): Promise<boolean>;
  categories(): Promise<string[]>;
}

function toProduct(doc: ProductDocument & { _id: unknown; createdAt: Date; updatedAt: Date }): Product {
  return {
    id: String(doc._id),
    slug: doc.slug,
    name: doc.name,
    category: doc.category,
    price: doc.price,
    currency: doc.currency,
    shortDescription: doc.shortDescription ?? "",
    description: doc.description ?? "",
    images: (doc.images ?? []).map((image) => ({
      publicId: image.publicId,
      url: image.url,
      width: image.width ?? undefined,
      height: image.height ?? undefined
    })),
    properties: (doc.properties ?? []).map((property) => ({
      label: property.label,
      value: property.value
    })),
    featured: Boolean(doc.featured),
    published: Boolean(doc.published),
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString()
  };
}

async function buildUniqueSlug(name: string, excludeId?: string): Promise<string> {
  const base = slugify(name);
  let candidate = base;
  let counter = 1;
  while (true) {
    const existing = await ProductModel.findOne({ slug: candidate }).lean();
    if (!existing || String(existing._id) === excludeId) {
      return candidate;
    }
    counter += 1;
    candidate = `${base}-${counter}`;
  }
}

class MongoProductRepository implements ProductRepository {
  async listPublished(category?: string): Promise<Product[]> {
    await connectToDatabase();
    const filter: Record<string, unknown> = { published: true };
    if (category) {
      filter.category = category;
    }
    const docs = await ProductModel.find(filter).sort({ createdAt: -1 }).lean();
    return docs.map((doc) => toProduct(doc as never));
  }

  async listFeatured(): Promise<Product[]> {
    await connectToDatabase();
    const docs = await ProductModel.find({ published: true, featured: true })
      .sort({ createdAt: -1 })
      .lean();
    return docs.map((doc) => toProduct(doc as never));
  }

  async listAll(): Promise<Product[]> {
    await connectToDatabase();
    const docs = await ProductModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((doc) => toProduct(doc as never));
  }

  async getBySlug(slug: string): Promise<Product | null> {
    await connectToDatabase();
    const doc = await ProductModel.findOne({ slug }).lean();
    return doc ? toProduct(doc as never) : null;
  }

  async getById(id: string): Promise<Product | null> {
    await connectToDatabase();
    const doc = await ProductModel.findById(id).lean();
    return doc ? toProduct(doc as never) : null;
  }

  async create(input: ProductInput): Promise<Product> {
    await connectToDatabase();
    const slug = await buildUniqueSlug(input.name);
    const doc = await ProductModel.create({ ...input, slug });
    return toProduct(doc.toObject() as never);
  }

  async update(id: string, input: ProductInput): Promise<Product | null> {
    await connectToDatabase();
    const slug = await buildUniqueSlug(input.name, id);
    const doc = await ProductModel.findByIdAndUpdate(
      id,
      { ...input, slug },
      { new: true }
    ).lean();
    return doc ? toProduct(doc as never) : null;
  }

  async remove(id: string): Promise<boolean> {
    await connectToDatabase();
    const result = await ProductModel.findByIdAndDelete(id);
    return Boolean(result);
  }

  async categories(): Promise<string[]> {
    await connectToDatabase();
    const values = await ProductModel.distinct("category", { published: true });
    return (values as string[]).sort();
  }
}

export const productRepository: ProductRepository = new MongoProductRepository();
