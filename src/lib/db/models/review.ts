import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

const ReviewSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
    published: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export type ReviewDocument = InferSchemaType<typeof ReviewSchema>;

export const ReviewModel: Model<ReviewDocument> =
  (models.Review as Model<ReviewDocument>) ?? model<ReviewDocument>("Review", ReviewSchema);
