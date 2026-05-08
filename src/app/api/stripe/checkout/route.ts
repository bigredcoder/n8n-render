import { NextResponse } from "next/server";
import { z } from "zod";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { env } from "@/lib/env";
import { parseUtmCookie, UTM_COOKIE } from "@/lib/utm";

const schema = z.object({
  sku: z.enum(["audit", "governance", "membership"]),
});

const SKU_CONFIG: Record<
  z.infer<typeof schema>["sku"],
  { priceEnv: keyof typeof env.stripe; mode: Stripe.Checkout.SessionCreateParams.Mode; thankyou: string }
> = {
  audit: { priceEnv: "priceAudit", mode: "payment", thankyou: "/thank-you/audit" },
  governance: { priceEnv: "priceGovernance", mode: "payment", thankyou: "/thank-you/governance" },
  membership: { priceEnv: "priceMembership", mode: "subscription", thankyou: "/thank-you/membership" },
};

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const config = SKU_CONFIG[parsed.data.sku];
  const priceId = env.stripe[config.priceEnv] as string;
  if (!priceId) {
    return NextResponse.json(
      { error: `Stripe price for ${parsed.data.sku} is not configured` },
      { status: 503 },
    );
  }

  const cookieHeader = request.headers.get("cookie") ?? "";
  const utmCookieMatch = cookieHeader.split(";").map((s) => s.trim()).find((s) => s.startsWith(`${UTM_COOKIE}=`));
  const utm = parseUtmCookie(utmCookieMatch?.split("=")[1]);

  const stripe = getStripe();

  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      mode: config.mode,
      line_items: [{ price: priceId, quantity: 1 }],
      automatic_tax: { enabled: true },
      billing_address_collection: "required",
      return_url: `${env.siteUrl}${config.thankyou}?session_id={CHECKOUT_SESSION_ID}`,
      allow_promotion_codes: parsed.data.sku !== "audit",
      metadata: {
        sku: parsed.data.sku,
        utm_source: utm.utm_source ?? "",
        utm_medium: utm.utm_medium ?? "",
        utm_campaign: utm.utm_campaign ?? "",
        utm_content: utm.utm_content ?? "",
        utm_term: utm.utm_term ?? "",
      },
    });

    return NextResponse.json({ clientSecret: session.client_secret });
  } catch (err) {
    console.error("Stripe checkout creation failed", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Checkout failed" },
      { status: 500 },
    );
  }
}
