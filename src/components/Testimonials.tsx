import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="text-center font-serif text-3xl text-foreground md:text-4xl">
          What couples say
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={`${item.name}-${item.quote.slice(0, 24)}`}
              className="border border-border bg-background px-5 py-6"
            >
              <p className="text-muted leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-4 font-serif text-lg text-foreground">
                {item.name}
              </p>
              {item.detail ? (
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
