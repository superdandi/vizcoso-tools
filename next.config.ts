import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/vizcoso-tools",
  images: { unoptimized: true },
};

export default nextConfig;
