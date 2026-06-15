import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

const PropertySchema = new Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const ImageSchema = new Schema(
  {
    publicId: { type: String, required: true },
    url: { type: String, required: true },
    width: { type: Number },
    height: { type: Number }
  },
  { _id: false }
);

const ProductSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, default: "INR" },
    shortDescription: { type: String, default: "" },
    description: { type: String, default: "" },
    images: { type: [ImageSchema], default: [] },
    properties: { type: [PropertySchema], default: [] },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true, index: true }
  },
  { timestamps: true }
);

export type ProductDocument = InferSchemaType<typeof ProductSchema>;

export const ProductModel: Model<ProductDocument> =
  (models.Product as Model<ProductDocument>) ?? model<ProductDocument>("Product", ProductSchema);
