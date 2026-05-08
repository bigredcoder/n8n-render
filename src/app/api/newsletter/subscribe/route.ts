import { NextResponse } from "next/server";
import { z } from "zod";
import { subscribeToBeehiiv } from "@/lib/beehiiv";
import { parseUtmCookie, UTM_COOKIE } from "@/lib/utm";

const schema = z.object({
  email: z.string().email(),
  source: z.string().optional(),
});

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

  const cookieHeader = request.headers.get("cookie") ?? "";
  const utmCookieMatch = cookieHeader.split(";").map((s) => s.trim()).find((s) => s.startsWith(`${UTM_COOKIE}=`));
  const utm = parseUtmCookie(utmCookieMatch?.split("=")[1]);

  const referer = request.headers.get("referer") ?? undefined;

  await subscribeToBeehiiv({
    email: parsed.data.email,
    utm,
    referringSite: referer,
    customFields: parsed.data.source ? { source: parsed.data.source } : undefined,
  });

  return NextResponse.json({ ok: true });
}
