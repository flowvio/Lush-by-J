import type { Review } from "@/lib/constants";
import { StarRating } from "./StarRating";

interface ReviewCardProps {
  review: Review;
  className?: string;
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  return (
    <article
      className={[
        "bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-soft-blush/50",
        "transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(212,135,143,0.12)]",
        className ?? "",
      ].join(" ")}
    >
      <div className="flex items-center justify-between mb-3">
        <StarRating rating={review.rating} size="sm" />
        <time
          dateTime={review.date}
          className="text-xs font-body text-warm-taupe"
        >
          {new Date(review.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>

      {review.title && (
        <h3 className="font-display text-lg font-semibold text-rich-espresso mb-2 leading-snug">
          {review.title}
        </h3>
      )}

      <p className="font-body text-sm text-rich-espresso/80 leading-relaxed mb-4">
        {review.body}
      </p>

      <div className="flex items-center gap-2 pt-3 border-t border-soft-blush/40">
        <span className="font-body text-sm font-semibold text-rich-espresso">
          {review.author}
        </span>
        {review.verified && (
          <span className="inline-flex items-center gap-1 text-[10px] font-body font-bold uppercase tracking-widest text-champagne-gold">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C9A96E"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Verified
          </span>
        )}
      </div>
    </article>
  );
}
