import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  output: "export",
};

export default nextConfig;
