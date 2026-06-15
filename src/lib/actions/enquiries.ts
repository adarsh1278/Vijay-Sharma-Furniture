"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/credentials";
import { connectToDatabase } from "@/lib/db/connect";
import { EnquiryModel } from "@/lib/db/models/enquiry";

export async function updateEnquiryStatusAction(id: string, status: string): Promise<void> {
  await requireSession();
  if (!["new", "contacted", "closed"].includes(status)) {
    return;
  }
  await connectToDatabase();
  await EnquiryModel.findByIdAndUpdate(id, { status });
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
}

export async function deleteEnquiryAction(id: string): Promise<void> {
  await requireSession();
  await connectToDatabase();
  await EnquiryModel.findByIdAndDelete(id);
  revalidatePath("/admin/enquiries");
}
