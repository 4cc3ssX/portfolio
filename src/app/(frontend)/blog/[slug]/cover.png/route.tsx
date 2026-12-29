import { notFound } from "next/navigation";
import { coverFor } from "@/components/cover";
import site from "@/content/site.json";
import { card } from "@/lib/og";
import { getPosts, minutes } from "@/lib/posts";

// A plain route rather than opengraph-image.tsx: inside a route group Next adds
// a hash to that URL, and the structured data needs one it can name.
export const dynamic = "force-static";
export const revalidate = 1800;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await getPosts()).find((item) => item.slug === slug);
  if (!post) notFound();
  return card({
    title: post.title,
    note: `${site.name}, ${minutes(post)} min read`,
    tubes: coverFor(slug).tubes,
    // Artwork at under half size on the right, clear of the title.
    viewBox: "-860 -190 1486 780",
  });
}
