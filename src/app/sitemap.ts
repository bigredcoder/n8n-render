import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.siteUrl;
  const lastModified = new Date();

  const routes = [
    "/",
    "/about",
    "/services",
    "/services/ai-workflow-audit",
    "/services/implementation-sprint",
    "/services/fractional-head-of-ai",
    "/services/governance-starter-kit",
    "/contact",
    "/legal/privacy",
    "/legal/terms",
    "/legal/refunds",
  ];

  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/services") ? 0.8 : 0.6,
  }));
}
