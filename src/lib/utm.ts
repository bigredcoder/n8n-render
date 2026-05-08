const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

export const UTM_COOKIE = "spai_utm";
export const UTM_TTL_DAYS = 90;

export function extractUtmFromUrl(url: string | URL): Utm {
  const u = typeof url === "string" ? new URL(url) : url;
  const out: Utm = {};
  for (const k of UTM_KEYS) {
    const v = u.searchParams.get(k);
    if (v) out[k] = v;
  }
  return out;
}

export function utmToCookieValue(utm: Utm): string {
  return encodeURIComponent(JSON.stringify(utm));
}

export function parseUtmCookie(value: string | undefined): Utm {
  if (!value) return {};
  try {
    return JSON.parse(decodeURIComponent(value)) as Utm;
  } catch {
    return {};
  }
}
