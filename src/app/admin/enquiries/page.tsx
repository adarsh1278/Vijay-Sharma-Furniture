import { connectToDatabase } from "@/lib/db/connect";
import { EnquiryModel } from "@/lib/db/models/enquiry";
import { EnquiryRow } from "@/components/admin/enquiry-row";
import type { Enquiry } from "@/lib/products/types";

export const dynamic = "force-dynamic";

async function loadEnquiries(): Promise<Enquiry[]> {
  await connectToDatabase();
  const docs = await EnquiryModel.find().sort({ createdAt: -1 }).limit(100).lean();
  return docs.map((doc) => ({
    id: String(doc._id),
    productName: doc.productName,
    quantity: doc.quantity,
    intent: doc.intent === "buy" ? "buy" : "order",
    status: (doc.status as Enquiry["status"]) ?? "new",
    createdAt: (doc.createdAt as Date).toISOString()
  }));
}

export default async function AdminEnquiriesPage() {
  const enquiries = await loadEnquiries();

  return (
    <div className="admin-shell py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-ink">Enquiries</h1>
        <p className="mt-1 text-sm text-slate">
          Every Buy and Add to Order tap is logged here so you can follow up.
        </p>
      </div>

      <div className="rounded-xl border border-line bg-paper overflow-hidden">
        {enquiries.length > 0 ? (
          <div className="divide-y divide-line">
            {enquiries.map((enquiry) => (
              <EnquiryRow key={enquiry.id} enquiry={enquiry} />
            ))}
          </div>
        ) : (
          <p className="px-5 py-16 text-center text-sm text-slate">
            No enquiries yet. They will appear here when customers tap Buy or Add to Order.
          </p>
        )}
      </div>
    </div>
  );
}
