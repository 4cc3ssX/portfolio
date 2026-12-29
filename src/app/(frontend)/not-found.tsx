import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <main className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 pt-20">
        <h1 className="h2">This page doesn’t exist</h1>
        <p className="max-w-[27em] text-xl">
          The link may be old, or the address may have a typo in it.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link className="btn dark big" href="/">
            Go to the home page
          </Link>
          <Link className="btn ghost big" href="/blog">
            All articles
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
