/** @type {import('next').NextConfig} */
const nextConfig = {
  // Self-hosted Node server (SSR). Nginx sits in front as a reverse proxy.
  output: "standalone",
  images: { unoptimized: true },

  // nodemailer is not in Next's default external list; keep it a real
  // node_module in the standalone output instead of bundling it (it loads
  // transports and service data dynamically).
  serverExternalPackages: ["nodemailer"],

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
