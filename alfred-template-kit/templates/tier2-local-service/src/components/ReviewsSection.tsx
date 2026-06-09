import Link from "next/link";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { StarRating } from "@/components/StarRating";
import {
  getFeaturedReviews,
  getReviewSummary,
  hasReviewsOnSite,
} from "@/lib/reviews";
import { site } from "@/lib/site";

export function ReviewsSection() {
  const summary = getReviewSummary();
  const reviews = getFeaturedReviews(12);
  const hasReviews = hasReviewsOnSite();

  return (
    <section
      id="reviews"
      className="scroll-mt-24 overflow-hidden border-y border-sand bg-white py-12 sm:py-14"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">
            Patient reviews
          </p>
          <h2
            id="reviews-heading"
            className="mt-2 font-display text-3xl font-semibold text-sage-dark sm:text-4xl"
          >
            Loved by Oklahoma City families
          </h2>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <StarRating
              rating={summary.averageRating}
              size="md"
              label={`${summary.averageRating} star average`}
            />
            <span className="text-lg font-semibold text-ink">
              {summary.averageRating.toFixed(1)} on {summary.source}
            </span>
            {summary.totalReviewCount != null && summary.totalReviewCount > 0 && (
              <span className="text-muted">
                · {summary.totalReviewCount.toLocaleString()}+ reviews
              </span>
            )}
          </div>

          {summary.profileUrl && (
            <a
              href={summary.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm font-semibold text-terracotta hover:text-terracotta-dark"
            >
              Read all reviews on Google →
            </a>
          )}
        </div>
      </div>

      {hasReviews ? (
        <ReviewsCarousel reviews={reviews} source={summary.source} />
      ) : (
        <div className="mx-auto mt-8 max-w-2xl px-4 text-center sm:px-6">
          <div className="rounded-2xl border border-dashed border-sage/40 bg-sage/5 px-6 py-10">
            <StarRating rating={5} size="md" />
            <p className="mt-4 font-display text-xl font-semibold text-sage-dark">
              Your Google reviews go here
            </p>
            <p className="mt-3 text-sm text-muted">
              Add reviews to <code className="text-xs">google-reviews.json</code>
            </p>
          </div>
        </div>
      )}

      <p className="mx-auto mt-6 max-w-6xl px-4 text-center text-xs text-muted sm:px-6">
        Reviews from verified {summary.source} patient feedback.
        {summary.profileUrl && (
          <>
            {" "}
            <Link
              href={summary.profileUrl}
              className="font-medium text-terracotta hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Leave a review for {site.shortName}
            </Link>
          </>
        )}
      </p>
    </section>
  );
}
