export type ReviewSource = "Google" | "Email" | "Verified buyer";

export type Review = {
  id: string;
  productSlug: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  date: string;
  source: ReviewSource;
  /**
   * Placeholder reviews only render when `NODE_ENV === "development"`.
   * Never invent social proof for production.
   */
  placeholder?: boolean;
};

export const reviews: Review[] = [
  {
    id: "placeholder-1",
    productSlug: "sturmtiger",
    name: "Alex R.",
    rating: 5,
    title: "Shelf presence is unreal",
    body: "The 380mm barrel reads instantly. The parts feel sturdy and the instructions stayed clear through the casemate. Will buy the next kit.",
    date: "2026-11-10",
    source: "Email",
    placeholder: true,
  },
  {
    id: "placeholder-2",
    productSlug: "sturmtiger",
    name: "Jordan M.",
    rating: 5,
    title: "Missing piece fixed same week",
    body: "One small plate was short in bag 4. Messaged Brikade, got a replacement on the way, and finished the build. That's how it should work.",
    date: "2026-11-14",
    source: "Verified buyer",
    placeholder: true,
  },
  {
    id: "placeholder-3",
    productSlug: "sturmtiger",
    name: "Sam K.",
    rating: 4,
    title: "Serious display kit",
    body: "Weekend build with my teenager. Interior detail and the crane/rocket sold us. Looking forward to more WWII kits from this brand.",
    date: "2026-11-18",
    source: "Google",
    placeholder: true,
  },
];

export function getVisibleReviews(productSlug?: string): Review[] {
  const isDev = process.env.NODE_ENV === "development";
  return reviews.filter((review) => {
    if (productSlug && review.productSlug !== productSlug) return false;
    if (review.placeholder && !isDev) return false;
    return true;
  });
}

export function averageRating(list: Review[]): number | null {
  if (list.length === 0) return null;
  const sum = list.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / list.length) * 10) / 10;
}
