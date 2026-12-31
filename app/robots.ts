import type { MetadataRoute } from "next";
import { WWW_ORIGIN } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${WWW_ORIGIN}/sitemap.xml`,
  };
}
