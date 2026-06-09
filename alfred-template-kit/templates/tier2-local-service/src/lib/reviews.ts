import reviewsData from "@/data/google-reviews.json";

export type GoogleReview = {
  id: string;
  author: string;
  rating: number;
  text: string;
  relativeDate?: string;
};

export type ReviewsData = {
  source: string;
  profileUrl: string;
  averageRating: number;
  totalReviewCount: number | null;
  reviews: GoogleReview[];
};

const data = reviewsData as ReviewsData;

/** Reviews shown on the home page (newest / listed order in JSON). */
export function getFeaturedReviews(limit = 9) {
  return data.reviews
    .filter((r) => r.text?.trim() && r.author?.trim())
    .slice(0, limit);
}

export function getReviewSummary() {
  const featured = getFeaturedReviews(100);
  const count =
    data.totalReviewCount ?? (featured.length > 0 ? featured.length : null);
  // Use official Google average; featured reviews are a curated sample (often all 5★).
  const average = data.averageRating;

  return {
    source: data.source,
    profileUrl: data.profileUrl,
    averageRating: average,
    totalReviewCount: count,
    featuredCount: featured.length,
  };
}

export function hasReviewsOnSite() {
  return getFeaturedReviews(1).length > 0;
}
