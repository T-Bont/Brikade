import Link from "next/link";
import {
  averageRating,
  getVisibleReviews,
  type Review,
} from "@/lib/reviews";

type ProductReviewsProps = {
  productSlug: string;
};

function Stars({ rating }: { rating: number }) {
  return (
    <span className="tracking-widest text-accent" aria-label={`${rating} out of 5`}>
      {"★".repeat(rating)}
      <span className="text-border">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="border border-border bg-surface px-5 py-6">
      <Stars rating={review.rating} />
      <h3 className="mt-3 font-display text-xl font-semibold uppercase tracking-wide">
        {review.title}
      </h3>
      <p className="mt-3 text-sm text-muted leading-relaxed sm:text-base">
        “{review.body}”
      </p>
      <p className="mt-4 text-xs uppercase tracking-wide text-muted">
        {review.name} · {review.source}
        {review.placeholder ? " · Preview" : ""}
      </p>
    </article>
  );
}

export function ProductReviews({ productSlug }: ProductReviewsProps) {
  const list = getVisibleReviews(productSlug);
  const avg = averageRating(list);

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <p className="section-label">{"// Field reports"}</p>
      <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
        Reviews
      </h2>

      {list.length === 0 || avg == null ? (
        <div className="mt-8 border border-border bg-surface px-5 py-8">
          <p className="text-muted leading-relaxed">
            Our first builders are reviewing now. Built yours?{" "}
            <Link
              href="/contact?topic=review"
              className="text-accent underline decoration-accent/40 underline-offset-4"
            >
              Send us your review
            </Link>
            .
          </p>
        </div>
      ) : (
        <>
          <p className="mt-3 text-muted">
            <span className="text-accent font-semibold">{avg.toFixed(1)}</span>{" "}
            average · {list.length}{" "}
            {list.length === 1 ? "review" : "reviews"}
            {process.env.NODE_ENV === "development" &&
            list.some((r) => r.placeholder)
              ? " (placeholders shown in development only)"
              : ""}
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {list.map((review) => (
              <li key={review.id}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
