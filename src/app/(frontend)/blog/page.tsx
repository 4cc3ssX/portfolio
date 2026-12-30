import type { Metadata } from "next";
import Link from "next/link";
import { Plates } from "@/components/blog/plates";
import { Drawing } from "@/components/drawing";
import { Marks } from "@/components/marks";
import { SiteFooter } from "@/components/site-footer";
import site from "@/content/site.json";
import { getPosts, minutes, partsOf, postDate, seriesOf } from "@/lib/posts";

// Also when a post with a future publish date appears.
export const revalidate = 60;

const title = "Writing";
const description = site.writing.index;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", siteName: site.name, url: "/blog", title, description },
};

const WORDS = "no one two three four five six seven eight nine ten eleven twelve".split(" ");

export default async function BlogPage() {
  const posts = await getPosts();
  const allSeries = [
    ...new Map(
      posts.flatMap((post) => {
        const series = seriesOf(post);
        return series ? [[series.id, series]] : [];
      })
    ).values(),
  ].map((series) => {
    const parts = partsOf(posts, series.id);
    const total = parts.reduce((sum, post) => sum + minutes(post), 0);
    return { ...series, parts, length: WORDS[total] ?? total };
  });

  return (
    <>
      <main className="in frame">
        <section className="row desk:h-[461px]">
          <div className="w2 flex flex-col justify-end gap-3.5 px-(--pad) pt-[52px] pb-[35px] desk:gap-5 desk:pt-0 desk:pr-10 desk:pb-12">
            <h1 className="text-[58px]! leading-[0.98]! desk:text-[clamp(56px,5.7vw,82px)]!">
              {title}
            </h1>
            <p className="max-w-[470px] text-lg leading-normal desk:text-xl desk:leading-normal">
              {description}
            </p>
          </div>
          <div className="grid-paper w2 flex h-[330px] items-center justify-center overflow-hidden border-line max-desk:border-t desk:h-auto desk:border-l">
            <Plates parts={allSeries[0]?.parts.length || posts.length} />
          </div>
          <Marks />
        </section>

        {allSeries.map(({ id, name, description, parts, length }, index) => (
          <section key={id} className="row">
            <div className="px-(--pad) pt-9 pb-8 desk:pt-11 desk:pb-12">
              <h2>{name}</h2>
              <p className="mt-3.5">
                {description} About {length} minutes from start to finish.
              </p>
              <Link className="bt mt-6 px-5" href={`/blog/${parts[0].slug}`}>
                Start with part {parts[0].partNumber ?? 1}
              </Link>
            </div>
            <ol className="w3 grid auto-rows-fr border-line max-desk:border-t desk:border-l">
              {parts.map((post, i) => (
                <li key={post.slug} className="border-line not-first:border-t">
                  <Link
                    className="fill flex h-full min-h-[78px] items-center gap-4 px-(--pad) py-4 desk:gap-[26px] desk:py-0"
                    href={`/blog/${post.slug}`}
                    // The drawing above is of the first series.
                    data-part={index === 0 ? i + 1 : undefined}
                  >
                    <span className="mono max-desk:self-start max-desk:pt-[3px]">
                      {post.partNumber ?? i + 1}
                    </span>
                    <span className="flex-1 text-[19px] leading-[1.3] font-semibold tracking-[-0.025em] desk:text-[22px] desk:leading-[1.3]">
                      {post.title}
                    </span>
                    <span className="mono flex-none max-desk:self-start max-desk:pt-[3px]">
                      {minutes(post)} min
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <Marks at={[0, 25, 100]} />
          </section>
        ))}

        <section>
          <div className="hd pb-[22px]! desk:pt-[72px]! desk:pb-[34px]!">
            <h2>All articles</h2>
            {posts.length === 0 && <p className="mt-3.5">Nothing here yet.</p>}
            <Marks at={[0, 25, 100]} />
          </div>
          <ul>
            {posts.map((post) => (
              <li key={post.slug} className="border-line not-last:border-b">
                <Link
                  className="fill flex flex-col gap-4 px-(--pad) py-[26px] desk:grid desk:grid-cols-[292fr_612fr_264px] desk:items-center desk:gap-7 desk:py-[34px]"
                  href={`/blog/${post.slug}`}
                >
                  <span className="mono self-start pt-1.5 max-desk:hidden">{postDate(post)}</span>
                  <span>
                    <h3 className="text-[23px]! text-balance desk:text-[26px]!">{post.title}</h3>
                    <span className="mt-2.5 block max-w-[560px]">{post.excerpt}</span>
                    <span className="sub mt-2.5 block text-base">
                      <span className="desk:hidden">{postDate(post)}, </span>
                      {minutes(post)} min read
                    </span>
                  </span>
                  <Drawing
                    slug={post.slug}
                    className="order-first mb-1 w-60 desk:order-none desk:mb-0 desk:h-[141px] desk:w-[264px]"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
