import Link from "next/link";
import { Package, Tags, Inbox, Star, ArrowRight } from "lucide-react";
import { connectToDatabase } from "@/lib/db/connect";
import { ProductModel } from "@/lib/db/models/product";
import { CategoryModel } from "@/lib/db/models/category";
import { EnquiryModel } from "@/lib/db/models/enquiry";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function loadStats() {
  await connectToDatabase();
  const [products, published, featured, categories, enquiries, recent] = await Promise.all([
    ProductModel.countDocuments(),
    ProductModel.countDocuments({ published: true }),
    ProductModel.countDocuments({ featured: true }),
    CategoryModel.countDocuments(),
    EnquiryModel.countDocuments({ status: "new" }),
    EnquiryModel.find().sort({ createdAt: -1 }).limit(5).lean()
  ]);
  return { products, published, featured, categories, enquiries, recent };
}

export default async function AdminDashboardPage() {
  const stats = await loadStats();

  const cards = [
    { label: "Products", value: stats.products, sub: `${stats.published} published`, icon: Package },
    { label: "Featured", value: stats.featured, sub: "on home page", icon: Star },
    { label: "Categories", value: stats.categories, sub: "in catalog", icon: Tags },
    { label: "New enquiries", value: stats.enquiries, sub: "awaiting reply", icon: Inbox }
  ];

  return (
    <div className="admin-shell py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-slate">An overview of your shop.</p>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-lg bg-ink text-paper px-5 py-2.5 text-sm font-medium hover:bg-bark transition-colors"
        >
          Add product
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-xl border border-line bg-paper p-5">
              <Icon className="text-brass" size={20} />
              <p className="mt-4 text-3xl font-display text-ink">{card.value}</p>
              <p className="text-sm font-medium text-bark">{card.label}</p>
              <p className="text-xs text-slate mt-0.5">{card.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-xl border border-line bg-paper">
        <div className="flex items-center justify-between px-6 py-4 border-b border-line">
          <h2 className="font-medium text-ink">Recent enquiries</h2>
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center gap-1 text-sm text-slate hover:text-ink transition-colors"
          >
            View all
            <ArrowRight size={14} />
          </Link>
        </div>
        {stats.recent.length > 0 ? (
          <div className="divide-y divide-line">
            {stats.recent.map((enquiry) => (
              <div key={String(enquiry._id)} className="flex items-center justify-between px-6 py-3.5">
                <div>
                  <p className="text-sm font-medium text-ink">{enquiry.productName}</p>
                  <p className="text-xs text-slate">
                    Qty {enquiry.quantity} · {enquiry.intent === "buy" ? "Buy now" : "Enquiry"}
                  </p>
                </div>
                <span className="text-xs text-slate">{formatDate(enquiry.createdAt as Date)}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="px-6 py-8 text-sm text-slate">No enquiries yet.</p>
        )}
      </div>
    </div>
  );
}
