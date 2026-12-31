import type { NextConfig } from "next";

const CARTO_TILE_HOSTS = [
  "https://a.basemaps.cartocdn.com",
  "https://b.basemaps.cartocdn.com",
  "https://c.basemaps.cartocdn.com",
  "https://d.basemaps.cartocdn.com",
].join(" ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              `img-src 'self' data: blob: https://images.unsplash.com ${CARTO_TILE_HOSTS}`,
              `connect-src 'self' ${CARTO_TILE_HOSTS}`,
              "worker-src 'self' blob:",
              "frame-src https://www.youtube-nocookie.com",
            ].join("; "),
          },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              `connect-src 'self' ${CARTO_TILE_HOSTS}`,
              "script-src 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },

  images: {
    remotePatterns: [
      { hostname: "images.unsplash.com", protocol: "https" },
      { hostname: "a.basemaps.cartocdn.com", protocol: "https" },
      { hostname: "b.basemaps.cartocdn.com", protocol: "https" },
      { hostname: "c.basemaps.cartocdn.com", protocol: "https" },
      { hostname: "d.basemaps.cartocdn.com", protocol: "https" },
    ],
  },
};

export default nextConfig;
