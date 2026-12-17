import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  typescript: { ignoreBuildErrors: true },
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "hls.js": path.resolve(process.cwd(), "node_modules/hls.js/dist/hls.js"),
    };
    return config;
  },
};

export default nextConfig;
