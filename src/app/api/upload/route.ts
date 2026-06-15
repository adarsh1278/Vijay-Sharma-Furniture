import { NextResponse, type NextRequest } from "next/server";
import { getSession } from "@/lib/auth/session";
import { uploadImage } from "@/lib/cloudinary/service";
import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const files = formData.getAll("files").filter((entry): entry is File => entry instanceof File);

  if (files.length === 0) {
    return NextResponse.json({ error: "No files received" }, { status: 400 });
  }

  try {
    const uploaded = await Promise.all(
      files.map(async (file) => {
        const buffer = Buffer.from(await file.arrayBuffer());
        try {
          // Attempt Cloudinary upload
          return await uploadImage(buffer, "vijay-furniture/products");
        } catch (cloudinaryError) {
          console.warn("Cloudinary upload failed, falling back to local storage:", cloudinaryError);

          // Local fallback: save to public/uploads/
          const uploadsDir = path.join(process.cwd(), "public", "uploads");
          await fs.mkdir(uploadsDir, { recursive: true });

          // Generate a unique filename
          const extension = file.name.split(".").pop() || "jpg";
          const filename = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${extension}`;
          const filepath = path.join(uploadsDir, filename);

          await fs.writeFile(filepath, buffer);

          return {
            publicId: `local-${filename}`,
            url: `/uploads/${filename}`,
            width: 800,
            height: 600
          };
        }
      })
    );
    return NextResponse.json({ images: uploaded });
  } catch (error) {
    console.error("Upload route error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
