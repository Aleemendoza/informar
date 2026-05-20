import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    typedRoutes: true
  },
  transpilePackages: [
    "@informar/content",
    "@informar/seo",
    "@informar/supabase",
    "@informar/types",
    "@informar/ui"
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**"
      }
    ]
  }
};

export default nextConfig;
