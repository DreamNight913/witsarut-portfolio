import type { MetadataRoute } from "next";
import { previewNoIndex, siteOrigin } from "@/lib/portfolio-seo";

export default function robots(): MetadataRoute.Robots {
  if (previewNoIndex) return { rules: { userAgent: "*", disallow: "/" } };
  // Keep the public wildcard policy unchanged and name the two search crawlers explicitly.
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: ["Googlebot", "OAI-SearchBot"], allow: "/" }],
    sitemap: siteOrigin + "/sitemap.xml",
  };
}
