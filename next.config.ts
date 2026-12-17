import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  // The old design drafts lived under /de/test; they were never indexed, so they simply go home.
  // Category slugs that map to Wissen hubs redirect permanently instead of answering 404.
  async redirects() {
    return [
      { source: "/de/test", destination: "/de", permanent: true },
      { source: "/de/test/:path*", destination: "/de", permanent: true },
      { source: "/de/kategorien/cola", destination: "/de/wissen/cola-zucker-pro-100ml", permanent: true },
      { source: "/de/kategorien/energy", destination: "/de/wissen/energy-drinks-zucker-vergleichen", permanent: true },
      { source: "/de/kategorien/iced-tea", destination: "/de/wissen/eistee-zucker-im-alltag", permanent: true },
    ];
  },
};

export default nextConfig;
