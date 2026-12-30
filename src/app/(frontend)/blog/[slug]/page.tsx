import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/blog/mdx-content";
import { Reader } from "@/components/blog/reader";
import { RefreshRouteOnSave } from "@/components/blog/refresh-route-on-save";
import { articleFor, Drawing } from "@/components/drawing";
import { JsonLd } from "@/components/json-ld";
import { LETTER } from "@/components/logo";
import { Marks } from "@/components/marks";
import { SiteFooter } from "@/components/site-footer";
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

  const { codes, contents } = articleFor(slug);
  const headings = extractHeadings(post.content).map(({ id, title }) => ({
    id,
    title: contents?.[id] ?? title,
  }));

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
      <main className="in frame">
        <article>
          <header className="relative border-b border-line px-(--pad) pt-[30px] pb-7 desk:pt-[76px] desk:pb-11">
            <Link href="/blog" className="under underline-offset-[5px]!">
              {inSeries ? `${series?.name}, part ${at + 1} of ${parts.length}` : "All articles"}
            </Link>
            <h1 className="mt-2 max-w-[1080px] text-[40px]! leading-[1.06]! tracking-[-0.05em]! text-balance desk:text-[clamp(48px,4.73vw,68px)]! desk:leading-[1.02]! desk:tracking-[-0.055em]!">
              {post.title}
            </h1>
            <div className="mt-[22px] flex items-center gap-3.5 desk:mt-[30px]">
              <span className="flex size-[54px] items-center justify-center rounded-lg border border-ink">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 120 120"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path transform="translate(15.71 0)" d={LETTER} />
                  <path d="M16.63 120L32.63 104H103.37L87.37 120Z" />
                </svg>
              </span>
              <p className="leading-[1.35]">
                <span className="block font-semibold">{site.name}</span>
                <span className="text-base leading-[1.35] text-sub">
                  {postDate(post)}, {minutes(post)} min read
                </span>
              </p>
            </div>
            <Marks at={[0, 100]} />
          </header>
          {codes && (
            <div className="codes" aria-hidden="true">
              {codes.map((code, i) => (
                <span key={code} data-on={code === "404"} style={{ "--i": i } as object}>
                  <b className="font-medium">{code}</b>
                </span>
              ))}
            </div>
          )}
          <Reader headings={headings}>
            <MDXContent source={post.content} />
          </Reader>
        </article>

        <section aria-label="More to read">
          {inSeries && (
            <>
              <div className="hd pb-[22px]! desk:pt-16! desk:pb-[30px]!">
                <h2>Keep going</h2>
                <Marks />
              </div>
              <div className="row">
                {nearby.map(
                  ([label, part]) =>
                    part && (
                      <Link
                        key={label}
                        className="fill w2 flex flex-col justify-between gap-5 border-line px-(--pad) py-[26px] max-desk:not-first:border-t desk:gap-7 desk:py-[34px] desk:not-first:border-l"
                        href={`/blog/${part.slug}`}
                      >
                        <Drawing slug={part.slug} className="w-60 desk:h-[141px] desk:w-[264px]" />
                        <span>
                          <span className="sub block text-base">
                            {label}, part {parts.indexOf(part) + 1} of {parts.length}
                          </span>
                          <span className="mt-1.5 block text-[23px] leading-[1.2] font-semibold tracking-[-0.03em] text-balance desk:text-[26px] desk:leading-[1.2]">
                            {part.title}
                          </span>
                          <span className="sub mt-2.5 block text-base">
                            {minutes(part)} min read
                          </span>
                        </span>
                      </Link>
                    )
                )}
              </div>
            </>
          )}
          <div className="flex flex-wrap items-center justify-between gap-[18px] px-(--pad) py-7 desk:py-[34px]">
            <p className="text-xl leading-[1.55] text-pretty">
              Spotted a mistake, or do it differently? I’d like to hear about it.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link className="bt px-5" href="/#contact">
                Write to me
              </Link>
              <Link className="bt o px-5" href="/blog">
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
