import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

const CategorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, default: "" }
  },
  { timestamps: true }
);

export type CategoryDocument = InferSchemaType<typeof CategorySchema>;

export const CategoryModel: Model<CategoryDocument> =
  (models.Category as Model<CategoryDocument>) ?? model<CategoryDocument>("Category", CategorySchema);
