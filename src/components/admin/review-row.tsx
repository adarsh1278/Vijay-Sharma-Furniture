"use client";

import { useTransition } from "react";
import { Star, Trash2, Eye, EyeOff, Loader2 } from "lucide-react";
import { toggleReviewPublishAction, deleteReviewAction } from "@/lib/actions/reviews";

interface ReviewRowProps {
  review: {
    id: string;
    name: string;
    location: string;
    rating: number;
    comment: string;
    published: boolean;
    createdAt: string;
  };
}

export function ReviewRow({ review }: ReviewRowProps) {
  const [pendingPublish, startPublishTransition] = useTransition();
  const [pendingDelete, startDeleteTransition] = useTransition();

  function handleTogglePublish() {
    startPublishTransition(async () => {
      await toggleReviewPublishAction(review.id, !review.published);
    });
  }

  function handleDelete() {
    if (confirm(`Are you sure you want to delete the review by ${review.name}?`)) {
      startDeleteTransition(async () => {
        await deleteReviewAction(review.id);
      });
    }
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5">
      <div className="space-y-1.5 flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-ink text-sm sm:text-base">{review.name}</span>
          <span className="text-xs text-slate">({review.location})</span>
          <div className="flex items-center gap-0.5 ml-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < review.rating ? "fill-brass text-brass" : "text-line"}
              />
            ))}
          </div>
        </div>
        <p className="text-sm text-bark italic leading-relaxed">"{review.comment}"</p>
        <p className="text-[10px] text-slate">{review.createdAt}</p>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
        <button
          onClick={handleTogglePublish}
          disabled={pendingPublish || pendingDelete}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium border transition-colors ${
            review.published
              ? "bg-mist text-ok border-ok/20 hover:bg-ok/10"
              : "bg-paper text-slate border-line hover:bg-mist"
          }`}
        >
          {pendingPublish ? (
            <Loader2 size={12} className="animate-spin" />
          ) : review.published ? (
            <Eye size={12} />
          ) : (
            <EyeOff size={12} />
          )}
          <span>{review.published ? "Published" : "Hidden"}</span>
        </button>

        <button
          onClick={handleDelete}
          disabled={pendingPublish || pendingDelete}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-slate hover:bg-mist hover:text-danger transition-colors"
          aria-label="Delete review"
        >
          {pendingDelete ? (
            <Loader2 size={14} className="animate-spin text-danger" />
          ) : (
            <Trash2 size={14} />
          )}
        </button>
      </div>
    </div>
  );
}
