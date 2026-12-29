import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/cover";
import { SiteFooter } from "@/components/site-footer";
import { Tube } from "@/components/tube";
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

export default async function BlogPage() {
  const posts = await getPosts();
  const allSeries = new Map(
    posts.flatMap((post) => {
      const series = seriesOf(post);
      return series ? [[series.id, series]] : [];
    })
  );

  return (
    <>
      <main>
        <section className="relative">
          <svg
            className="rib rib-blog"
            data-stage="grow"
            width="1440"
            height="900"
            viewBox="0 0 1440 900"
            aria-hidden="true"
          >
            <Tube
              d="M2400 60H1290A170 170 0 0 0 1120 230V560A170 170 0 0 1 950 730H-1000"
              width={89.6}
              rim={0.55}
            />
          </svg>
          <div className="wrap relative pt-[84px]">
            <h1 className="text-[clamp(54px,7.4vw,108px)] leading-none font-semibold tracking-[-0.05em]">
              {title}
            </h1>
            <p className="mt-[22px] max-w-[27em] text-[21px] text-pretty">{description}</p>
            {[...allSeries.values()].map((series) => {
              const parts = partsOf(posts, series.id);
              const total = parts.reduce((sum, post) => sum + minutes(post), 0);
              return (
                <article
                  key={series.id}
                  className="gl split mt-[60px] desk:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
                >
                  <div className="copy items-start">
                    <h2 className="text-[clamp(36px,3.6vw,50px)] leading-[1.06] font-semibold tracking-[-0.04em]">
                      {series.name}
                    </h2>
                    <p className="text-[19px] text-pretty">
                      {series.description} About {total} minutes from start to finish.
                    </p>
                    <Link className="btn dark big mt-auto" href={`/blog/${parts[0].slug}`}>
                      Start with part {parts[0].partNumber ?? 1}
                    </Link>
                  </div>
                  <ol className="pane parts">
                    {parts.map((post, i) => (
                      <li key={post.slug} className="flex flex-1">
                        <Link className="part flex-1" href={`/blog/${post.slug}`}>
                          <span className="num">{post.partNumber ?? i + 1}</span>
                          <span className="linked flex-1 text-[19px] leading-[1.35] font-semibold tracking-[-0.015em]">
                            {post.title}
                          </span>
                          <span className="flex-none text-base">{minutes(post)} min</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </article>
              );
            })}
          </div>
        </section>

        <section className="wrap sec">
          <h2 className="h2">All articles</h2>
          {posts.length === 0 && <p className="mt-6">Nothing here yet.</p>}
          <ul className="mt-[34px]">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link className="story" href={`/blog/${post.slug}`}>
                  <div className="flex flex-col gap-3">
                    <h3 className="linked text-[clamp(24px,2.4vw,33px)] leading-[1.18] font-semibold tracking-[-0.03em] text-balance">
                      {post.title}
                    </h3>
                    <p className="max-w-[34em] text-[19px] text-pretty text-sub">{post.excerpt}</p>
                    <p className="pt-1 text-base">
                      {postDate(post)}, {minutes(post)} min read
                    </p>
                  </div>
                  <Cover slug={post.slug} className="aspect-16/10 rounded-[28px]" />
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
