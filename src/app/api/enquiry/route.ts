import { NextResponse, type NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db/connect";
import { EnquiryModel } from "@/lib/db/models/enquiry";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.productName !== "string") {
    return NextResponse.json({ error: "Invalid" }, { status: 400 });
  }

  try {
    await connectToDatabase();
    await EnquiryModel.create({
      productId: body.productId,
      productName: body.productName,
      quantity: Number(body.quantity ?? 1),
      intent: body.intent === "buy" ? "buy" : "order"
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
