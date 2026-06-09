"use client";

import type { GoogleReview } from "@/lib/reviews";
import { StarRating } from "@/components/StarRating";

type ReviewsCarouselProps = {
  reviews: GoogleReview[];
  source: string;
};

function ReviewCard({
  review,
  source,
}: {
  review: GoogleReview;
  source: string;
}) {
  return (
    <article
      className="flex h-full w-[min(100vw-2rem,22rem)] shrink-0 flex-col rounded-2xl border border-sand bg-cream/50 p-5 shadow-sm sm:w-80"
      aria-label={`Review by ${review.author}`}
    >
      <StarRating rating={review.rating} size="sm" />
      <blockquote className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-ink">
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <footer className="mt-3 border-t border-sand pt-3 text-sm">
        <cite className="font-semibold not-italic text-sage-dark">
          {review.author}
        </cite>
        {review.relativeDate && (
          <span className="mt-0.5 block text-xs text-muted">
            {review.relativeDate} · {source}
          </span>
        )}
      </footer>
    </article>
  );
}

export function ReviewsCarousel({ reviews, source }: ReviewsCarouselProps) {
  const track = [...reviews, ...reviews];

  return (
    <div className="relative mt-8 w-full">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20"
        aria-hidden
      />

      <div className="overflow-hidden">
        <div
          className="reviews-marquee flex w-max gap-4 py-1 pl-4 sm:gap-5 sm:pl-6"
          role="region"
          aria-label="Patient reviews carousel"
          aria-live="off"
        >
          {track.map((review, index) => (
            <ReviewCard
              key={`${review.id}-${index}`}
              review={review}
              source={source}
            />
          ))}
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-muted">
        Hover to pause · Scroll on mobile
      </p>
    </div>
  );
}
