import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

const EnquirySchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product" },
    productName: { type: String, required: true },
    quantity: { type: Number, required: true, default: 1 },
    intent: { type: String, enum: ["order", "buy"], default: "order" },
    status: { type: String, enum: ["new", "contacted", "closed"], default: "new", index: true }
  },
  { timestamps: true }
);

export type EnquiryDocument = InferSchemaType<typeof EnquirySchema>;

export const EnquiryModel: Model<EnquiryDocument> =
  (models.Enquiry as Model<EnquiryDocument>) ?? model<EnquiryDocument>("Enquiry", EnquirySchema);
