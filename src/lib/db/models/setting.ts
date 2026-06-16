import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

const SettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, index: true },
    value: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

export type SettingDocument = InferSchemaType<typeof SettingSchema>;

export const SettingModel: Model<SettingDocument> =
  (models.Setting as Model<SettingDocument>) ?? model<SettingDocument>("Setting", SettingSchema);
