import type { Metadata } from "next";
import site from "@/content/site.json";
import RootLayout, { viewport } from "./(frontend)/layout";
import NotFound from "./(frontend)/not-found";

/**
 * Addresses that match no route. The site and the admin each have a root
 * layout, so Next can't pick one for these and would show its own plain page.
 */
export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  icons: "/favicon.ico",
};

export { viewport };

export default function GlobalNotFound() {
  return (
    <RootLayout>
      <NotFound />
    </RootLayout>
  );
}
