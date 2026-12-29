import type { MetadataRoute } from "next";
import site from "@/content/site.json";

export default function robots(): MetadataRoute.Robots {
  return {
    // Images uploaded to posts are served from /api/media.
    rules: { userAgent: "*", allow: ["/", "/api/media/"], disallow: ["/admin", "/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
