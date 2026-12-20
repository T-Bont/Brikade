import type { Metadata } from "next";
import Link from "next/link";
import { commerce, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Policies",
  description: `Shipping, returns, parts guarantee, and privacy for ${site.name}.`,
  alternates: {
    canonical: "/policies",
  },
};

export default function PoliciesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="section-label">{"// Policies"}</p>
      <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide md:text-5xl">
        How we operate
      </h1>
      <p className="mt-4 text-muted leading-relaxed">
        Placeholder legal copy for launch. Replace with your final terms before
        taking live payments.
      </p>

      <section className="mt-12 space-y-4">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
          Shipping
        </h2>
        <p className="text-muted leading-relaxed">
          We currently ship to the United States and Canada. Orders typically
          leave within 1–3 business days. Free shipping applies to orders of $
          {commerce.freeShippingThreshold} or more. Below that threshold,
          shipping is calculated at checkout (placeholder US rate $
          {(commerce.shippingRates.us / 100).toFixed(2)}, Canada $
          {(commerce.shippingRates.ca / 100).toFixed(2)}).
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
          Returns &amp; refunds
        </h2>
        <p className="text-muted leading-relaxed">
          Unbuilt kits may be returned within {commerce.returnWindowDays} days
          of delivery for a full refund of the product price. Opened bags or
          fully/partially built kits are not eligible except where required by
          law. Contact us before shipping a return.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
          Missing &amp; broken pieces
        </h2>
        <p className="text-muted leading-relaxed">
          If a piece is missing or breaks, we replace it free for the life of
          your kit. Use the{" "}
          <Link
            href="/contact?topic=parts"
            className="text-accent underline decoration-accent/40 underline-offset-4"
          >
            parts request form
          </Link>{" "}
          with kit name, bag number, and step.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
          Privacy
        </h2>
        <p className="text-muted leading-relaxed">
          We collect contact and order information only to fulfill purchases and
          respond to messages. Payments are processed by Stripe; we do not store
          full card numbers. Contact form submissions are delivered via
          Web3Forms to {site.email}. We do not sell personal data.
        </p>
      </section>

      <p className="mt-12 text-sm text-muted">
        Questions?{" "}
        <Link
          href="/contact"
          className="text-accent underline decoration-accent/40 underline-offset-4"
        >
          Contact us
        </Link>
        .
      </p>
    </div>
  );
}
