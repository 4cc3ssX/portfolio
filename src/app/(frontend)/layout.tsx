import "./globals.css";

import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Highlights } from "@/components/highlights";
import { SiteHeader } from "@/components/site-header";
import { Stage } from "@/components/stage";
import site from "@/content/site.json";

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

export const viewport: Viewport = { themeColor: "#DDE2E5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${onest.variable} ${jetbrains.variable}`}>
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
