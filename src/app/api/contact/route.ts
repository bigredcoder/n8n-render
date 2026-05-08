import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceClient } from "@/lib/supabase/server";
import { sendContactNotification } from "@/lib/resend";
import { pushLeadToNotion } from "@/lib/notion";
import { parseUtmCookie, UTM_COOKIE } from "@/lib/utm";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  role: z.string().optional(),
  message: z.string().min(10),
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

  const { name, email, company, role, message, source } = parsed.data;

  const cookieHeader = request.headers.get("cookie") ?? "";
  const utmCookieMatch = cookieHeader.split(";").map((s) => s.trim()).find((s) => s.startsWith(`${UTM_COOKIE}=`));
  const utm = parseUtmCookie(utmCookieMatch?.split("=")[1]);

  // Persist to Supabase (best-effort).
  try {
    const supabase = createServiceClient();
    await supabase.from("leads").insert({
      email,
      name,
      company: company ?? null,
      role: role ?? null,
      source: source ?? null,
      utm: utm as never,
      notes: message,
    });
  } catch (err) {
    console.error("Failed to write lead to Supabase", err);
  }

  // Notify Brian + push to Notion (best-effort, non-blocking).
  await Promise.allSettled([
    sendContactNotification({ name, email, company, role, message, source }),
    pushLeadToNotion({ name, email, company, role, source, utm, notes: message }),
  ]);

  return NextResponse.json({ ok: true });
}
