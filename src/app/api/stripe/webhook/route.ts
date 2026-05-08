import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase/server";
import { sendAuditConfirmation } from "@/lib/resend";
import { pushLeadToNotion } from "@/lib/notion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const sig = request.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  if (!env.stripe.webhookSecret) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  }

  const body = await request.text();
  const stripe = getStripe();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, env.stripe.webhookSecret);
  } catch (err) {
    console.error("Stripe signature verification failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutCompleted(event.data.object);
        break;
      case "customer.subscription.created":
      case "customer.subscription.updated":
        await handleSubscriptionUpsert(event.data.object);
        break;
      case "customer.subscription.deleted":
        await handleSubscriptionDeleted(event.data.object);
        break;
      case "charge.refunded":
        await handleRefund(event.data.object);
        break;
      default:
        // No-op for unhandled events.
        break;
    }
  } catch (err) {
    console.error(`Stripe webhook handler failed for ${event.type}`, err);
    return NextResponse.json({ error: "Handler error" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const supabase = createServiceClient();
  const stripe = getStripe();

  const sku = (session.metadata?.sku as string | undefined) ?? "unknown";
  const email = session.customer_details?.email ?? session.customer_email;
  const fullName = session.customer_details?.name ?? null;
  if (!email) {
    console.warn("No email on completed checkout session", session.id);
    return;
  }

  // Determine role.
  const role =
    sku === "membership" ? "member" : sku === "audit" || sku === "governance" ? "product_owner" : "free";

  // Ensure auth user exists (idempotent).
  const userId = await findOrCreateUser(email, fullName);

  // Upsert profile.
  if (userId) {
    await supabase
      .from("profiles")
      .upsert({
        id: userId,
        email,
        full_name: fullName,
        role,
        stripe_customer_id: typeof session.customer === "string" ? session.customer : null,
      });
  }

  // Insert purchase row.
  const amountCents = session.amount_total ?? 0;
  await supabase.from("purchases").insert({
    profile_id: userId ?? null,
    email,
    sku,
    amount_cents: amountCents,
    currency: session.currency ?? "usd",
    stripe_payment_intent_id:
      typeof session.payment_intent === "string" ? session.payment_intent : null,
    stripe_checkout_session_id: session.id,
    metadata: (session.metadata ?? {}) as never,
  });

  // Side-effects: confirmation email + Notion push.
  let receiptUrl: string | null = null;
  if (typeof session.payment_intent === "string") {
    try {
      const pi = await stripe.paymentIntents.retrieve(session.payment_intent, {
        expand: ["latest_charge"],
      });
      const charge = pi.latest_charge as Stripe.Charge | null;
      receiptUrl = charge?.receipt_url ?? null;
    } catch (err) {
      console.error("Failed to retrieve payment intent for receipt", err);
    }
  }

  if (sku === "audit") {
    await sendAuditConfirmation({ to: email, fullName, amount: amountCents, receiptUrl });
  }

  await pushLeadToNotion({
    name: fullName ?? email,
    email,
    source: `purchase_${sku}`,
    stage: sku === "audit" ? "audit_buyer" : sku === "membership" ? "member" : "lead",
    utm: {
      utm_source: session.metadata?.utm_source,
      utm_campaign: session.metadata?.utm_campaign,
    },
    notes: `${sku} purchase, $${(amountCents / 100).toFixed(2)}, session ${session.id}`,
  });
}

async function findOrCreateUser(email: string, fullName: string | null): Promise<string | null> {
  const supabase = createServiceClient();
  try {
    const { data: created, error } = await supabase.auth.admin.createUser({
      email,
      email_confirm: true,
      user_metadata: fullName ? { full_name: fullName } : undefined,
    });
    if (created?.user) return created.user.id;
    if (error && !/already registered|exists/i.test(error.message)) {
      console.error("createUser failed", error);
      return null;
    }
  } catch (err) {
    console.error("createUser threw", err);
  }

  // User likely exists — look up by email.
  const { data: list } = await supabase.auth.admin.listUsers({ page: 1, perPage: 200 });
  const existing = list?.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
  return existing?.id ?? null;
}

async function handleSubscriptionUpsert(sub: Stripe.Subscription) {
  const supabase = createServiceClient();
  const customerId = typeof sub.customer === "string" ? sub.customer : sub.customer.id;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .maybeSingle();

  if (!profile) return;

  await supabase.from("subscriptions").upsert({
    profile_id: profile.id,
    sku: "membership",
    stripe_subscription_id: sub.id,
    status: sub.status,
    current_period_end: new Date(sub.current_period_end * 1000).toISOString(),
  });

  if (sub.status === "active" || sub.status === "trialing") {
    await supabase.from("profiles").update({ role: "member" }).eq("id", profile.id);
  }
}

async function handleSubscriptionDeleted(sub: Stripe.Subscription) {
  const supabase = createServiceClient();
  const customerId = typeof sub.customer === "string" ? sub.customer : sub.customer.id;
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("stripe_customer_id", customerId)
    .maybeSingle();
  if (!profile) return;

  await supabase
    .from("subscriptions")
    .update({ status: "canceled" })
    .eq("stripe_subscription_id", sub.id);

  if (profile.role === "member") {
    await supabase.from("profiles").update({ role: "free" }).eq("id", profile.id);
  }
}

async function handleRefund(charge: Stripe.Charge) {
  const supabase = createServiceClient();
  if (typeof charge.payment_intent !== "string") return;
  await supabase
    .from("purchases")
    .update({ metadata: { refunded: true, refunded_at: new Date().toISOString() } as never })
    .eq("stripe_payment_intent_id", charge.payment_intent);
}
