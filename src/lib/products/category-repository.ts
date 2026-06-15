import { connectToDatabase } from "@/lib/db/connect";
import { CategoryModel, type CategoryDocument } from "@/lib/db/models/category";
import { slugify } from "@/lib/utils";
import type { Category } from "@/lib/products/types";

export interface CategoryRepository {
  list(): Promise<Category[]>;
  create(name: string, description: string): Promise<Category>;
  remove(id: string): Promise<boolean>;
}

function toCategory(doc: CategoryDocument & { _id: unknown }): Category {
  return {
    id: String(doc._id),
    name: doc.name,
    slug: doc.slug,
    description: doc.description ?? ""
  };
}

class MongoCategoryRepository implements CategoryRepository {
  async list(): Promise<Category[]> {
    await connectToDatabase();
    const docs = await CategoryModel.find().sort({ name: 1 }).lean();
    return docs.map((doc) => toCategory(doc as never));
  }

  async create(name: string, description: string): Promise<Category> {
    await connectToDatabase();
    const slug = slugify(name);
    const doc = await CategoryModel.findOneAndUpdate(
      { slug },
      { name, slug, description },
      { new: true, upsert: true }
    ).lean();
    return toCategory(doc as never);
  }

  async remove(id: string): Promise<boolean> {
    await connectToDatabase();
    const result = await CategoryModel.findByIdAndDelete(id);
    return Boolean(result);
  }
}

export const categoryRepository: CategoryRepository = new MongoCategoryRepository();
