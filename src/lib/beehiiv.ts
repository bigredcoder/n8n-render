import { env } from "@/lib/env";

type SubscribeOpts = {
  email: string;
  utm?: Record<string, string | undefined>;
  referringSite?: string;
  customFields?: Record<string, string>;
  reactivateExisting?: boolean;
  sendWelcomeEmail?: boolean;
};

export async function subscribeToBeehiiv(opts: SubscribeOpts): Promise<{ ok: boolean }> {
  if (!env.beehiiv.apiKey || !env.beehiiv.publicationId) {
    return { ok: false };
  }

  const body: Record<string, unknown> = {
    email: opts.email,
    reactivate_existing: opts.reactivateExisting ?? true,
    send_welcome_email: opts.sendWelcomeEmail ?? true,
    utm_source: opts.utm?.utm_source,
    utm_campaign: opts.utm?.utm_campaign,
    utm_medium: opts.utm?.utm_medium,
    referring_site: opts.referringSite,
  };

  if (opts.customFields) {
    body.custom_fields = Object.entries(opts.customFields).map(([name, value]) => ({
      name,
      value,
    }));
  }

  try {
    const res = await fetch(
      `https://api.beehiiv.com/v2/publications/${env.beehiiv.publicationId}/subscriptions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.beehiiv.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      },
    );
    return { ok: res.ok };
  } catch (err) {
    console.error("Beehiiv subscribe failed", err);
    return { ok: false };
  }
}
