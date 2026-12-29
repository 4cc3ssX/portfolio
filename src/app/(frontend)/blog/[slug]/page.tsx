import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/blog/mdx-content";
import { Reader } from "@/components/blog/reader";
import { RefreshRouteOnSave } from "@/components/blog/refresh-route-on-save";
import { Cover, COVER_BOX, coverFor } from "@/components/cover";
import { JsonLd } from "@/components/json-ld";
import { Mark } from "@/components/logo";
import { SiteFooter } from "@/components/site-footer";
import { Tube } from "@/components/tube";
import site from "@/content/site.json";
import { extractHeadings } from "@/lib/headings";
import { getPost, getPosts, minutes, partsOf, postDate, seriesOf } from "@/lib/posts";

export const revalidate = 1800;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Page not found", robots: { index: false, follow: false } };

  const title = post.seo?.title || post.title;
  const description = post.seo?.description || post.excerpt || undefined;
  const url = `/blog/${post.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: site.name,
      url,
      title,
      description,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: [site.url],
      images: [{ url: `${url}/cover.png`, width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [post, posts, { isEnabled: isDraft }] = await Promise.all([
    getPost(slug),
    getPosts(),
    draftMode(),
  ]);
  if (!post) notFound();

  const series = seriesOf(post);
  const parts = series ? partsOf(posts, series.id) : [];
  const at = parts.findIndex((part) => part.slug === slug);
  const inSeries = at >= 0 && parts.length > 1;
  const nearby = inSeries
    ? ([
        ["Next", parts[at + 1]],
        ["Previous", parts[at - 1]],
      ] as const)
    : [];

  const cover = coverFor(slug);
  const wideBox = cover.wideViewBox ?? COVER_BOX;
  const author = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    url: site.url,
  };

  return (
    <>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: `${site.url}/blog/${slug}/cover.png`,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author,
          publisher: author,
          mainEntityOfPage: `${site.url}/blog/${slug}`,
          timeRequired: `PT${minutes(post)}M`,
        }}
      />
      {/* Only in draft mode, so public pages ship no preview code. */}
      {isDraft && <RefreshRouteOnSave />}
      <main>
        <article>
          <header className="wrap pt-11 desk:pt-[78px]">
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center font-semibold underline underline-offset-[6px]"
            >
              {inSeries ? `${series?.name}, part ${at + 1} of ${parts.length}` : "All articles"}
            </Link>
            <h1 className="mt-3.5 max-w-[15.5em] text-[clamp(38px,5vw,74px)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">
              {post.title}
            </h1>
            <div className="mt-[30px] flex items-center gap-3.5">
              <span className="flex size-12 flex-none items-center justify-center rounded-full bg-fill text-onfill">
                <Mark />
              </span>
              <p className="leading-[1.35]">
                <span className="block font-semibold">{site.name}</span>
                <span className="text-base text-sub">
                  {postDate(post)}, {minutes(post)} min read
                </span>
              </p>
            </div>
          </header>
          <div className="wrap pt-[54px]">
            <svg
              data-stage="turn"
              viewBox={wideBox}
              role="img"
              aria-label={cover.label}
              className="block h-auto w-full overflow-visible"
            >
              {cover.tubes.map((tube) => (
                <Tube key={tube.d} {...tube} viewBox={wideBox} />
              ))}
            </svg>
          </div>
          <Reader headings={extractHeadings(post.content)}>
            <MDXContent source={post.content} />
          </Reader>
        </article>

        <section className="wrap pt-20 desk:pt-[130px]" aria-label="More to read">
          {inSeries && (
            <>
              <h2 className="h2">Keep going</h2>
              <div className="mt-[34px] grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-6">
                {nearby.map(
                  ([label, part]) =>
                    part && (
                      <Link
                        key={label}
                        className="gl reveal block rounded-[40px] p-3.5"
                        href={`/blog/${part.slug}`}
                      >
                        <Cover slug={part.slug} className="aspect-16/8 rounded-[26px]" />
                        <span className="block px-4 pt-5 pb-3.5">
                          <span className="block text-base text-sub">
                            {label}, part {parts.indexOf(part) + 1} of {parts.length}
                          </span>
                          <span className="linked mt-1.5 block text-2xl leading-tight font-semibold tracking-[-0.025em] text-balance">
                            {part.title}
                          </span>
                          <span className="mt-2.5 block text-base">{minutes(part)} min read</span>
                        </span>
                      </Link>
                    )
                )}
              </div>
            </>
          )}
          <div className="gl reveal mt-10 flex flex-wrap items-center gap-x-10 gap-y-5 rounded-[40px] px-[22px] py-6 desk:px-9 desk:py-8">
            <p className="flex-[1_1_340px] text-xl text-pretty">
              Spotted a mistake, or do it differently? I’d like to hear about it.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link className="btn dark" href="/#contact">
                Write to me
              </Link>
              <Link className="btn ghost" href="/blog">
                All articles
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
