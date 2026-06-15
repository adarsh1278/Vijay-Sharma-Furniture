import { z } from "zod";

export const propertySchema = z.object({
  label: z.string().min(1, "Label is required"),
  value: z.string().min(1, "Value is required")
});

export const imageSchema = z.object({
  publicId: z.string().min(1),
  url: z.string().url(),
  width: z.number().optional(),
  height: z.number().optional()
});

export const productInputSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  category: z.string().min(1, "Category is required"),
  price: z.number().min(0, "Price cannot be negative"),
  currency: z.string().default("INR"),
  shortDescription: z.string().default(""),
  description: z.string().default(""),
  images: z.array(imageSchema).default([]),
  properties: z.array(propertySchema).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(true)
});

export const categoryInputSchema = z.object({
  name: z.string().min(2, "Category name is required"),
  description: z.string().default("")
});

export type ProductInputSchema = z.infer<typeof productInputSchema>;
export type CategoryInputSchema = z.infer<typeof categoryInputSchema>;
