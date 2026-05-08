import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { UTM_COOKIE, UTM_TTL_DAYS, extractUtmFromUrl, utmToCookieValue } from "@/lib/utm";

export async function middleware(request: NextRequest) {
  const response = await updateSession(request);

  const utm = extractUtmFromUrl(request.nextUrl);
  if (Object.keys(utm).length > 0 && !request.cookies.get(UTM_COOKIE)) {
    response.cookies.set(UTM_COOKIE, utmToCookieValue(utm), {
      maxAge: UTM_TTL_DAYS * 24 * 60 * 60,
      path: "/",
      sameSite: "lax",
      httpOnly: false,
    });
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/og|api/stripe/webhook|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
