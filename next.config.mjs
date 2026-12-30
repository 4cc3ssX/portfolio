import { withPayload } from "@payloadcms/next/withPayload";

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["next-mdx-remote"],
  serverExternalPackages: ["sharp"],
  compiler: {
    // Remove console logs only in production, excluding error logs
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
  poweredByHeader: false,
  // Turns on src/app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  async redirects() {
    return [{ source: "/projects", destination: "/#projects", permanent: true }];
  },
};

const payloadConfig = withPayload(nextConfig, { devBundleServerPackages: false });

const config = {
  ...payloadConfig,
  // Payload asks every page for the visitor's colour scheme, which makes Chrome
  // request the first page twice. Only the admin uses the answer.
  headers: async () =>
    (await payloadConfig.headers()).map((rule) =>
      rule.headers.some(({ key }) => key === "Critical-CH")
        ? { ...rule, source: "/admin/:path*" }
        : rule
    ),
};

export default config;
