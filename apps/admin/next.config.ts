import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    typedRoutes: true
  },
  transpilePackages: [
    "@informar/auth",
    "@informar/content",
    "@informar/supabase",
    "@informar/ui"
  ]
};

export default nextConfig;
