import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Old URLs → spec URLs (permanent).
  async redirects() {
    return [
      // The feature pages now live under /product.
      { source: "/features", destination: "/product", permanent: true },
      { source: "/features/:path*", destination: "/product/:path*", permanent: true },
      { source: "/legal/privacy-policy", destination: "/legal/privacy", permanent: true },
      { source: "/legal/terms-of-service", destination: "/legal/terms", permanent: true },
      { source: "/legal/cookie-policy", destination: "/legal/cookies", permanent: true },
      { source: "/talk-to-sales", destination: "/contact/sales", permanent: true },
      { source: "/platform/support", destination: "/support", permanent: true },
      // Recognition lives at the existing /about/awards page (same company address pattern).
      { source: "/recognition", destination: "/about/awards", permanent: true },
      { source: "/company/recognition", destination: "/about/awards", permanent: true },
      { source: "/awards", destination: "/about/awards", permanent: true },
      { source: "/fair-price-guarantee", destination: "/pricing/fair-price-guarantee", permanent: true },
      { source: "/overview", destination: "/prl", permanent: true },
      // Integrations Directory lives at the existing /ecosystem/integrations page.
      { source: "/integrations", destination: "/ecosystem/integrations", permanent: true },
      { source: "/apps", destination: "/ecosystem/integrations", permanent: true },
      { source: "/apps-directory", destination: "/ecosystem/integrations", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
