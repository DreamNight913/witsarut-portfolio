import type { MetadataRoute } from "next";
import { portfolioLocales } from "@/lib/portfolio-locale";
import { indexablePaths, languageAlternates, previewNoIndex } from "@/lib/portfolio-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (previewNoIndex) return [];
  return indexablePaths().flatMap(({ path, updatedAt }) => {
    const languages = languageAlternates(path);
    return portfolioLocales.map((locale) => ({ url: languages[locale], alternates: { languages }, ...(updatedAt ? { lastModified: updatedAt } : {}) }));
  });
}
