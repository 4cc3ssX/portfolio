import type { MetadataRoute } from "next";
import site from "@/content/site.json";
import { getPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const newest = posts
    .map((post) => post.updatedAt)
    .sort()
    .at(-1);
  return [
    { url: site.url },
    { url: `${site.url}/blog`, lastModified: newest },
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.updatedAt,
    })),
  ];
}
