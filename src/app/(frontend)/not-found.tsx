import type { Metadata } from "next";
import Link from "next/link";
import { Drawing } from "@/components/drawing";
import { Marks } from "@/components/marks";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <main className="in frame">
        <div className="row min-h-[calc(100svh-188px)] desk:min-h-[max(681px,100svh-193px)]">
          <div className="c w2 flex flex-col items-start justify-end gap-5 pt-14! pb-[34px]! desk:gap-[26px] desk:pr-10! desk:pb-12!">
            <h1>This page doesn’t exist</h1>
            <p className="max-w-[510px] text-lg leading-normal text-balance desk:text-xl desk:leading-normal">
              The link may be old, or the address may have a typo in it.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link className="bt" href="/">
                Go to the home page
              </Link>
              <Link className="bt o" href="/blog">
                All articles
              </Link>
            </div>
          </div>
          <div className="grid-paper w2 flex items-center justify-center border-line py-14 max-desk:border-t desk:border-l">
            {/* 200, 404 and 500, with an arrow on the middle one. */}
            <Drawing
              slug="http-status-codes-arent-optional-stop-using-200-for-everything"
              className="w-[min(420px,80%)] [&_rect:not([fill=currentColor])]:fill-paper"
            />
          </div>
          <Marks />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
