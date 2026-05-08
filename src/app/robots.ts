import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/account",
          "/admin",
          "/api",
          "/checkout",
          "/go",
          "/login",
          "/signup",
          "/reset",
          "/scorecard/results",
          "/thank-you",
        ],
      },
    ],
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
