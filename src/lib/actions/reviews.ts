"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/credentials";
import { connectToDatabase } from "@/lib/db/connect";
import { ReviewModel } from "@/lib/db/models/review";

export interface ReviewActionState {
  error?: string;
  success?: boolean;
}

export async function submitReviewAction(
  _prev: ReviewActionState,
  formData: FormData
): Promise<ReviewActionState> {
  const name = String(formData.get("name") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const rating = Number(formData.get("rating") ?? 5);
  const comment = String(formData.get("comment") ?? "").trim();

  if (!name || !location || !comment) {
    return { error: "Please fill in all fields (Name, Location, and Comment)." };
  }

  if (isNaN(rating) || rating < 1 || rating > 5) {
    return { error: "Rating must be between 1 and 5 stars." };
  }

  try {
    await connectToDatabase();
    await ReviewModel.create({
      name,
      location,
      rating,
      comment,
      published: true // auto-published by default, admin can hide it
    });

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Failed to submit review:", error);
    return { error: "Could not save your review. Please try again." };
  }
}

export async function toggleReviewPublishAction(id: string, published: boolean): Promise<void> {
  await requireSession();
  await connectToDatabase();
  await ReviewModel.findByIdAndUpdate(id, { published });
  revalidatePath("/admin/reviews");
  revalidatePath("/");
}

export async function deleteReviewAction(id: string): Promise<void> {
  await requireSession();
  await connectToDatabase();
  await ReviewModel.findByIdAndDelete(id);
  revalidatePath("/admin/reviews");
  revalidatePath("/");
}
