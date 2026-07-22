import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/*": ["./languages/**/*.json"],
  },
};

export default nextConfig;
