import "server-only";

import { cache } from "react";
import { draftMode } from "next/headers";
import type { Where } from "payload";
import type { PostsSelect } from "@/payload-types";
import { getPayloadClient } from "./payload/client";

/**
 * Only posts that are published *and* whose publishedAt has passed, so a post
 * published with a future date stays hidden until then.
 */
const live = (): Where[] => [
  { _status: { equals: "published" } },
  { publishedAt: { less_than_equal: new Date().toISOString() } },
];

// Author and cover image are left out: bylines and artwork come from the repo.
const summary = {
  title: true,
  slug: true,
  excerpt: true,
  publishedAt: true,
  updatedAt: true,
  createdAt: true,
  readingTime: true,
  series: true,
  partNumber: true,
} satisfies PostsSelect;

/** Published posts without their body, newest first. */
export const getPosts = cache(async () => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "posts",
    where: { and: live() },
    sort: "-publishedAt",
    depth: 1,
    limit: 200,
    select: summary,
  });
  return docs;
});

export type PostSummary = Awaited<ReturnType<typeof getPosts>>[number];

/** One post with its body. Drafts are visible only in draft mode. */
export const getPost = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode();
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "posts",
    where: { and: [{ slug: { equals: slug } }, ...(draft ? [] : live())] },
    draft,
    depth: 1,
    limit: 1,
    select: { ...summary, content: true, seo: true },
  });
  return docs[0] ?? null;
});

export const seriesOf = (post: Pick<PostSummary, "series">) =>
  post.series && typeof post.series === "object" ? post.series : null;

/** Published parts of a series, in order. */
export const partsOf = (posts: PostSummary[], seriesId: string) =>
  posts
    .filter((post) => seriesOf(post)?.id === seriesId)
    .sort((a, b) => (a.partNumber ?? 0) - (b.partNumber ?? 0));

export const minutes = (post: Pick<PostSummary, "readingTime">) => post.readingTime ?? 1;

/** UTC, so a post reads the same date wherever it is rendered. */
export const postDate = (post: Pick<PostSummary, "publishedAt" | "createdAt">) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(post.publishedAt ?? post.createdAt)
  );
