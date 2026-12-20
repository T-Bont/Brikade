import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getProduct } from "@/lib/products";
import { commerce, site } from "@/lib/site";

type CheckoutItem = {
  slug: string;
  qty: number;
};

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return null;
  }
  return new Stripe(key);
}

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        error:
          "Stripe is not configured. Add STRIPE_SECRET_KEY to .env.local and restart the server.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const items = (body as { items?: CheckoutItem[] })?.items;
  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json(
      { error: "Cart is empty." },
      { status: 400 },
    );
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  let subtotalCents = 0;

  for (const item of items) {
    if (
      !item ||
      typeof item.slug !== "string" ||
      typeof item.qty !== "number" ||
      !Number.isFinite(item.qty)
    ) {
      return NextResponse.json(
        { error: "Invalid cart line." },
        { status: 400 },
      );
    }

    const qty = Math.floor(item.qty);
    if (qty < 1 || qty > 99) {
      return NextResponse.json(
        { error: "Quantity must be between 1 and 99." },
        { status: 400 },
      );
    }

    const product = getProduct(item.slug);
    if (!product) {
      return NextResponse.json(
        { error: `Unknown product: ${item.slug}` },
        { status: 400 },
      );
    }

    const unitAmount = Math.round(product.price * 100);
    subtotalCents += unitAmount * qty;

    const imageUrl = product.mainImage.src.startsWith("http")
      ? product.mainImage.src
      : `${site.url}${product.mainImage.src}`;

    lineItems.push({
      quantity: qty,
      price_data: {
        currency: commerce.currency,
        unit_amount: unitAmount,
        product_data: {
          name: product.title,
          description: product.shortDescription.slice(0, 400),
          images: [imageUrl],
          metadata: { slug: product.slug },
        },
      },
    });
  }

  const qualifiesForFreeShipping =
    subtotalCents >= commerce.freeShippingThreshold * 100;

  const shippingOptions: Stripe.Checkout.SessionCreateParams.ShippingOption[] =
    qualifiesForFreeShipping
      ? [
          {
            shipping_rate_data: {
              type: "fixed_amount",
              fixed_amount: { amount: 0, currency: commerce.currency },
              display_name: "Free shipping",
              delivery_estimate: {
                minimum: { unit: "business_day", value: 3 },
                maximum: { unit: "business_day", value: 10 },
              },
            },
          },
        ]
      : [
          {
            shipping_rate_data: {
              type: "fixed_amount",
              fixed_amount: {
                amount: commerce.shippingRates.us,
                currency: commerce.currency,
              },
              display_name: "US shipping",
              delivery_estimate: {
                minimum: { unit: "business_day", value: 3 },
                maximum: { unit: "business_day", value: 7 },
              },
            },
          },
          {
            shipping_rate_data: {
              type: "fixed_amount",
              fixed_amount: {
                amount: commerce.shippingRates.ca,
                currency: commerce.currency,
              },
              display_name: "Canada shipping",
              delivery_estimate: {
                minimum: { unit: "business_day", value: 5 },
                maximum: { unit: "business_day", value: 12 },
              },
            },
          },
        ];

  const baseUrl = site.url.replace(/\/$/, "");

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/products/sturmtiger`,
      shipping_address_collection: {
        allowed_countries: [...commerce.allowedCountries],
      },
      shipping_options: shippingOptions,
      phone_number_collection: { enabled: true },
      allow_promotion_codes: true,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL." },
        { status: 500 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to create checkout session.",
      },
      { status: 500 },
    );
  }
}
