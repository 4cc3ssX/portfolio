import "./globals.css";

import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Highlights } from "@/components/highlights";
import { SiteHeader } from "@/components/site-header";
import { Stage } from "@/components/stage";
import site from "@/content/site.json";

/** Runs in <head>, so the first paint already has the right colours. */
const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

const onest = Onest({ subsets: ["latin"], variable: "--font-onest" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  twitter: { card: "summary_large_image", creator: "@ryam_dev" },
  manifest: "/manifest.webmanifest",
};

// ponytail: follows the system, not the header's switch, which would need a script.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#DAE1EE" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1026" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script sets data-theme before React sees the element.
    <html
      lang="en"
      className={`${onest.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Stage />
        <SiteHeader />
        {children}
        <Highlights />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
