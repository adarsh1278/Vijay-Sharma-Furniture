"use client";

import { useState, useTransition, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, MessageSquare, X, CheckCircle2, Loader2 } from "lucide-react";
import { submitReviewAction, type ReviewActionState } from "@/lib/actions/reviews";

interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface ReviewsSectionProps {
  reviews: Review[];
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const [active, setActive] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [selectedRating, setSelectedRating] = useState(5);
  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<ReviewActionState>({});

  useEffect(() => {
    if (reviews.length <= 1 || modalOpen) return;

    const interval = setInterval(() => {
      setActive((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 5000); // auto-scroll slide every 5 seconds

    return () => clearInterval(interval);
  }, [reviews.length, modalOpen]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("rating", String(selectedRating));

    setState({});
    startTransition(async () => {
      const res = await submitReviewAction({}, formData);
      setState(res);
      if (res.success) {
        setTimeout(() => {
          setModalOpen(false);
          setSelectedRating(5);
          setState({});
        }, 1500);
      }
    });
  };

  const nextSlide = () => {
    setActive((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActive((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const hasReviews = reviews.length > 0;

  return (
    <section className="shell py-20 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-clay font-semibold">Testimonials</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl text-ink">What our customers say</h2>
          <p className="mt-3 text-bark max-w-md text-sm sm:text-base">
            We are proud of our quality woodwork. Here are genuine reviews from families who bought our furniture.
          </p>
        </div>
        <button
          onClick={() => {
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-full border border-ink bg-paper px-6 py-3 text-sm font-medium hover:bg-ink hover:text-paper transition-all duration-300 shadow-sm shrink-0 self-start sm:self-end cursor-pointer"
        >
          <MessageSquare size={16} />
          Write a Review
        </button>
      </div>

      {/* Reviews Slider */}
      {hasReviews ? (
        <div className="relative max-w-4xl mx-auto px-4 sm:px-12 py-4">
          <div className="overflow-hidden rounded-2xl border border-line bg-paper p-8 sm:p-12 shadow-sm relative min-h-[220px] flex flex-col justify-between transition-all duration-500">
            <div className="space-y-6">
              {/* Stars */}
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < reviews[active].rating ? "fill-brass text-brass" : "text-line"}
                  />
                ))}
              </div>
              
              {/* Comment */}
              <p className="font-display text-lg sm:text-2xl text-ink italic leading-relaxed">
                "{reviews[active].comment}"
              </p>
            </div>

            {/* Author */}
            <div className="mt-8 pt-6 border-t border-line/60 flex items-center justify-between">
              <div>
                <span className="font-semibold text-ink text-sm sm:text-base">
                  {reviews[active].name}
                </span>
                <span className="text-xs text-slate ml-2">
                  ({reviews[active].location})
                </span>
              </div>
              <span className="text-xs text-slate">{reviews[active].createdAt}</span>
            </div>
          </div>

          {/* Navigation Controls */}
          {reviews.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-[-16px] sm:left-0 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-slate hover:text-ink hover:border-ink transition-colors shadow-sm cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-[-16px] sm:right-0 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-slate hover:text-ink hover:border-ink transition-colors shadow-sm cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight size={20} />
              </button>
              
              {/* Dot Indicators */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active === i ? "w-6 bg-brass" : "w-2 bg-line"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  ></button>
                ))}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line bg-paper py-16 text-center max-w-lg mx-auto">
          <p className="text-sm text-slate">No reviews approved yet. Be the first to add your feedback!</p>
        </div>
      )}

      {/* Review Submission Modal Dialog */}
      {modalOpen && (
        <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-2xl border border-line bg-paper p-6 relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate hover:bg-mist hover:text-ink transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            <h3 className="font-display text-2xl text-ink font-600 mb-2">Write a Review</h3>
            <p className="text-sm text-slate mb-6">Your honest experience helps our family business grow.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="reviewer-name" className="field-label">Name</label>
                <input
                  id="reviewer-name"
                  name="name"
                  type="text"
                  required
                  className="field-input"
                  placeholder="e.g. Ramesh Kumar"
                />
              </div>

              {/* Location */}
              <div>
                <label htmlFor="reviewer-location" className="field-label">Location (City)</label>
                <input
                  id="reviewer-location"
                  name="location"
                  type="text"
                  required
                  className="field-input"
                  placeholder="e.g. Kanpur"
                />
              </div>

              {/* Rating selection (Stars) */}
              <div>
                <label className="field-label">Rating</label>
                <div className="flex items-center gap-1.5 py-1">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isFilled = hoverRating !== null ? star <= hoverRating : star <= selectedRating;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSelectedRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-1 -ml-1 text-line hover:scale-110 transition-transform cursor-pointer"
                        aria-label={`Rate ${star} star`}
                      >
                        <Star
                          size={28}
                          className={isFilled ? "fill-brass text-brass" : "text-line"}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Comment */}
              <div>
                <label htmlFor="reviewer-comment" className="field-label">Your Experience</label>
                <textarea
                  id="reviewer-comment"
                  name="comment"
                  required
                  rows={4}
                  className="field-input resize-none"
                  placeholder="Describe your furniture build quality, polish finish, or shop experience..."
                />
              </div>

              {/* Success / Error Message display */}
              {state.success && (
                <div className="flex items-center gap-2 text-sm text-ok font-medium bg-ok/10 border border-ok/20 rounded-lg p-3 animate-in slide-in-from-top">
                  <CheckCircle2 size={16} />
                  <span>Thank you! Your review has been saved.</span>
                </div>
              )}
              {state.error && (
                <div className="text-sm text-danger font-medium bg-danger/10 border border-danger/20 rounded-lg p-3 animate-in slide-in-from-top">
                  {state.error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isPending || state.success}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-ink text-paper py-3.5 text-sm font-semibold hover:bg-bark transition-colors disabled:opacity-60 shadow-sm cursor-pointer"
              >
                {isPending ? <Loader2 size={16} className="animate-spin" /> : null}
                <span>{state.success ? "Submitted" : "Submit Review"}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
