import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: "export",
  basePath: "/bioagroforestal_web",
  assetPrefix: "/bioagroforestal_web/",
  images: {
    unoptimized: true,
    qualities: [75, 95],
  },
};

export default nextConfig;
