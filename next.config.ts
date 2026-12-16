import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Cursor/preview suele abrir por 127.7.183.164; sin esto el JS del carrito no hidrata en dev */
  allowedDevOrigins: ["127.7.183.164", "127.0.0.1", "localhost"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/**",
      },
    ],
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