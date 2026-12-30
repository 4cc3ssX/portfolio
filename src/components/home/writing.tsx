import Link from "next/link";
import site from "@/content/site.json";
import { getPosts, postDate } from "@/lib/posts";

export async function Writing() {
  // Four newest, oldest first, so a series reads from its first part.
  const posts = (await getPosts()).slice(0, 4).reverse();
  return (
    <section id="writing" className="row">
      <div className="c max-desk:pt-11! desk:pt-[84px]! desk:pb-[72px]!">
        <h2 className="reveal">Writing</h2>
        <p className="mt-3.5">{site.writing.home}</p>
        <Link className="bt o mt-[22px]" href="/blog">
          All articles
        </Link>
      </div>
      <ol className="w3 border-line max-desk:border-t desk:border-l desk:pt-[72px]">
        {posts.map((post) => (
          <li key={post.slug} className="border-line not-first:border-t desk:border-t">
            <Link
              className="fill block min-h-[120px] px-(--pad) py-[18px] desk:flex desk:min-h-[84px] desk:items-center desk:justify-between desk:gap-[30px] desk:py-0"
              href={`/blog/${post.slug}`}
            >
              <span className="block text-xl leading-[1.3] desk:text-[22px] desk:leading-[1.3] font-semibold tracking-[-0.025em]">
                {post.title}
              </span>
              <span className="mono mt-2 block flex-none desk:mt-0">{postDate(post)}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
