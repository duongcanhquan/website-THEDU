import type { NextConfig } from "next";

function imageHosts() {
  const patterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
    {
      protocol: "https",
      hostname: "images.unsplash.com",
      pathname: "/**",
    },
  ];
  const raw = process.env.R2_PUBLIC_URL;
  if (!raw) return patterns;
  try {
    patterns.push({
      protocol: "https",
      hostname: new URL(raw).hostname,
      pathname: "/**",
    });
  } catch {
    return patterns;
  }
  return patterns;
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: imageHosts(),
  },
  transpilePackages: ["remotion", "@remotion/player"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
