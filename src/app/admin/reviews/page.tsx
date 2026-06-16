import { connectToDatabase } from "@/lib/db/connect";
import { ReviewModel } from "@/lib/db/models/review";
import { ReviewRow } from "@/components/admin/review-row";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  await connectToDatabase();
  const rawReviews = await ReviewModel.find().sort({ createdAt: -1 }).lean();

  const reviews = rawReviews.map((r) => ({
    id: String(r._id),
    name: String(r.name),
    location: String(r.location),
    rating: Number(r.rating),
    comment: String(r.comment),
    published: Boolean(r.published),
    createdAt: r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN") : ""
  }));

  return (
    <div className="admin-shell py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-ink">Reviews</h1>
        <p className="mt-1 text-sm text-slate">
          Manage testimonials submitted by visitors. Toggle visibility to show or hide them in the homepage carousel.
        </p>
      </div>

      {reviews.length > 0 ? (
        <div className="rounded-xl border border-line bg-paper overflow-hidden shadow-sm">
          <div className="divide-y divide-line">
            {reviews.map((review) => (
              <ReviewRow key={review.id} review={review} />
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-line bg-paper py-16 text-center">
          <p className="text-sm text-slate">No customer reviews submitted yet.</p>
        </div>
      )}
    </div>
  );
}
