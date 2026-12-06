/** @type {import('next').NextConfig} */
const nextConfig = {
  // Self-hosted Node server (SSR). Nginx sits in front as a reverse proxy.
  output: "standalone",
  images: { unoptimized: true },

  // `next dev` blocks HMR/asset requests whose Origin differs from the server
  // host. Allow the loopback aliases so opening the dev server as 127.0.0.1
  // (instead of localhost) does not spam cross-origin warnings.
  allowedDevOrigins: ["127.0.0.1", "localhost"],

  // M3 merges the standalone Do's & Don'ts page into /faq.
  async redirects() {
    return [
      {
        source: "/dos-and-donts",
        destination: "/faq",
        permanent: true,
      },
      // R0 (docs/redesign/R0-foundation.md): Inquiries became the FAQ page.
      { source: "/inquiries", destination: "/faq", permanent: true },
      // The admin Species and Map2-stations sections merged into "Map & Plants".
      {
        source: "/admin/species",
        destination: "/admin/map/plants",
        permanent: true,
      },
      {
        source: "/admin/species/:path*",
        destination: "/admin/map/plants/:path*",
        permanent: true,
      },
      {
        source: "/admin/map2-stations",
        destination: "/admin/map/stations",
        permanent: true,
      },
      {
        source: "/admin/map2-stations/:path*",
        destination: "/admin/map/stations/:path*",
        permanent: true,
      },
      // R5 (docs/redesign/R5-faq.md): the inquiries inbox was removed.
      { source: "/admin/inquiries", destination: "/admin", permanent: true },
      { source: "/admin/inquiries/:path*", destination: "/admin", permanent: true },
    ];
  },

  // Cache headers for the Unity WebGL payload and media. In production nginx
  // serves /build/ straight from disk with the same rules (see nginx.conf);
  // these apply to `next dev` and to any asset Next serves itself.
  async headers() {
    return [
      {
        source: "/build/Build/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
      {
        source: "/build/:path*",
        headers: [{ key: "Cache-Control", value: "no-cache" }],
      },
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800" },
        ],
      },
      {
        // Admin-uploaded media (served by nginx in production; this covers
        // `next dev`). Filenames are random, so cache hard.
        source: "/uploads/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
