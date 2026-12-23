import { NextResponse } from "next/server";
import Stripe from "stripe";

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return null;
  }
  return new Stripe(key);
}

// Events that can mean "this checkout got paid". Async payment methods
// (Klarna etc.) complete the session while still unpaid, then fire
// async_payment_succeeded once the money actually arrives.
const PAID_SESSION_EVENTS = new Set([
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded",
]);

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !webhookSecret) {
    console.error(
      "[brikade] Stripe webhook not configured: set STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET.",
    );
    return NextResponse.json(
      { error: "Stripe webhook is not configured." },
      { status: 500 },
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header." },
      { status: 400 },
    );
  }

  // Signature verification needs the exact raw body, so read it as text
  // before any JSON parsing.
  const payload = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch {
    console.error("[brikade] Stripe webhook signature verification failed.");
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.async_payment_failed") {
    console.log(
      `[brikade] async payment failed for session ${event.data.object.id} - do not ship.`,
    );
    return NextResponse.json({ received: true });
  }

  if (!PAID_SESSION_EVENTS.has(event.type)) {
    return NextResponse.json({ received: true });
  }

  // Re-fetch the session from Stripe instead of trusting the event payload,
  // so delayed or duplicated events can't leave us with stale state.
  const eventSession = event.data.object as Stripe.Checkout.Session;
  let session: Stripe.Checkout.Session;
  try {
    session = await stripe.checkout.sessions.retrieve(eventSession.id, {
      expand: ["line_items"],
    });
  } catch (error) {
    // A missing session (e.g. a Dashboard "send test webhook" sample) has
    // nothing to fulfill; acknowledge it so Stripe stops retrying.
    if (
      error instanceof Stripe.errors.StripeInvalidRequestError &&
      error.code === "resource_missing"
    ) {
      console.warn(
        `[brikade] webhook for unknown session ${eventSession.id} - ignoring.`,
      );
      return NextResponse.json({ received: true });
    }
    console.error("[brikade] failed to retrieve checkout session:", error);
    // 500 makes Stripe retry delivery later.
    return NextResponse.json(
      { error: "Failed to retrieve checkout session." },
      { status: 500 },
    );
  }

  if (session.payment_status === "unpaid") {
    console.log(
      `[brikade] checkout ${session.id} completed but awaiting async payment - not fulfilled yet.`,
    );
    return NextResponse.json({ received: true });
  }

  console.log(
    "[brikade] ORDER PAID",
    JSON.stringify({
      eventId: event.id,
      sessionId: session.id,
      paymentStatus: session.payment_status,
      amountTotalCents: session.amount_total,
      currency: session.currency,
      customer: session.customer_details,
      shipping: session.collected_information?.shipping_details,
      items: (session.line_items?.data ?? []).map((item) => ({
        description: item.description,
        quantity: item.quantity,
        amountTotalCents: item.amount_total,
      })),
    }),
  );
  // TODO(fulfillment): save the order and/or place the supplier order here.
  // Stripe can deliver this event more than once, so that step must be
  // idempotent (key it on the session id above) once a store exists.

  return NextResponse.json({ received: true });
}
