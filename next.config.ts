import type { NextConfig } from "next";
/** @type {import('next').NextConfig} */

const nextConfig: NextConfig = {
  output: "export",
  agentRules: false,
  experimental: {
    agentUpgrade: false
  },
  // basePath: "/edith-mom",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
