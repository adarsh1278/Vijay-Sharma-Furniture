import { NextResponse, type NextRequest } from "next/server";
import { getSession } from "@/lib/auth/session";
import { deleteImage } from "@/lib/cloudinary/service";
import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const publicId = body?.publicId;

  if (!publicId || typeof publicId !== "string") {
    return NextResponse.json({ error: "publicId required" }, { status: 400 });
  }

  try {
    if (publicId.startsWith("local-")) {
      const filename = publicId.replace("local-", "");
      const filepath = path.join(process.cwd(), "public", "uploads", filename);
      await fs.unlink(filepath).catch(() => undefined);
    } else {
      await deleteImage(publicId);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
