function required(value: string | undefined, key: string): string {
  if (!value) throw new Error(`Missing required environment variable: ${key}`);
  return value;
}

export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  },

  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY ?? "",
    publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "",
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? "",
    priceAudit: process.env.STRIPE_PRICE_AUDIT ?? "",
    priceGovernance: process.env.STRIPE_PRICE_GOVERNANCE_KIT ?? "",
    priceMembership: process.env.STRIPE_PRICE_MEMBERSHIP ?? "",
  },

  resend: {
    apiKey: process.env.RESEND_API_KEY ?? "",
    from: process.env.RESEND_FROM_EMAIL ?? "Brian <brian@systempromptai.com>",
    adminEmail: process.env.ADMIN_EMAIL ?? "",
  },

  beehiiv: {
    apiKey: process.env.BEEHIIV_API_KEY ?? "",
    publicationId: process.env.BEEHIIV_PUBLICATION_ID ?? "",
  },

  notion: {
    apiKey: process.env.NOTION_API_KEY ?? "",
    leadsDatabaseId: process.env.NOTION_LEADS_DATABASE_ID ?? "",
  },

  analytics: {
    plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? "",
    posthogKey: process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "",
    posthogHost: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
  },

  cal: {
    link: process.env.NEXT_PUBLIC_CAL_LINK ?? "",
    kickoffLink: process.env.NEXT_PUBLIC_CAL_KICKOFF_LINK ?? "",
  },
};

export function requireEnv() {
  required(env.supabase.url, "NEXT_PUBLIC_SUPABASE_URL");
  required(env.supabase.anonKey, "NEXT_PUBLIC_SUPABASE_ANON_KEY");
  required(env.stripe.secretKey, "STRIPE_SECRET_KEY");
  required(env.stripe.webhookSecret, "STRIPE_WEBHOOK_SECRET");
  required(env.resend.apiKey, "RESEND_API_KEY");
}
