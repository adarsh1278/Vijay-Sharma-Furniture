"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/credentials";
import { connectToDatabase } from "@/lib/db/connect";
import { SettingModel } from "@/lib/db/models/setting";

export async function getSetting(key: string, defaultValue = ""): Promise<string> {
  try {
    await connectToDatabase();
    const doc = await SettingModel.findOne({ key }).lean();
    return doc ? doc.value : defaultValue;
  } catch (error) {
    console.error(`Failed to get setting ${key}:`, error);
    return defaultValue;
  }
}

export async function getSettings(): Promise<Record<string, string>> {
  try {
    await connectToDatabase();
    const docs = await SettingModel.find().lean();
    const settings: Record<string, string> = {};
    docs.forEach((doc) => {
      settings[doc.key] = doc.value;
    });
    return settings;
  } catch (error) {
    console.error("Failed to get all settings:", error);
    return {};
  }
}

export async function updateSettingAction(key: string, value: string): Promise<void> {
  await requireSession();
  await connectToDatabase();
  await SettingModel.findOneAndUpdate(
    { key },
    { value },
    { upsert: true, new: true }
  );
  revalidatePath("/");
  revalidatePath("/admin/settings");
}
