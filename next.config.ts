import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Ensure the local MDX blog content is bundled when routes are traced on Vercel.
  outputFileTracingIncludes: {
    "/blog": ["./src/content/blog/**/*.mdx"],
    "/blog/[slug]": ["./src/content/blog/**/*.mdx"],
    "/": ["./src/content/blog/**/*.mdx"],
    "/sitemap.xml": ["./src/content/blog/**/*.mdx"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
