import Link from "next/link";
import site from "@/content/site.json";
import { getPosts, postDate } from "@/lib/posts";

export async function Writing() {
  // Four newest, oldest first, so a series reads from its first part.
  const posts = (await getPosts()).slice(0, 4).reverse();
  return (
    <section
      id="writing"
      className="wrap grid gap-x-[60px] gap-y-8 pt-[88px] desk:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] desk:pt-[230px]"
    >
      <div className="flex flex-col gap-[18px]">
        <h2 className="h2">Writing</h2>
        <p className="max-w-[20em] text-pretty">{site.writing.home}</p>
        <Link className="btn ghost self-start" href="/blog">
          All articles
        </Link>
      </div>
      <ol>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link className="post" href={`/blog/${post.slug}`}>
              <span className="linked flex-[1_1_300px] text-[22px] leading-[1.35] font-semibold tracking-[-0.02em]">
                {post.title}
              </span>
              <span className="pt-1 text-base">{postDate(post)}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
