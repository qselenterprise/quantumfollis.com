import type { MetadataRoute } from "next";
import { HELP_ARTICLES } from "@/lib/helpArticles";
import { WWW_ORIGIN } from "@/lib/site";

const PAGES = ["", "/test", "/help", "/tutorials", "/support", "/privacy", "/terms", "/delete-data"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...HELP_ARTICLES.map((a) => `/help/${a.slug}`)].map((path) => ({
    url: `${WWW_ORIGIN}${path || "/"}`,
  }));
}
