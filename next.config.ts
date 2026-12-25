import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Crawlers loading every shelter photo used up Vercel's monthly image quota
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "new-s3.shelterluv.com",
        pathname: "/profile-pictures/**",
      },
      {
        protocol: "https",
        hostname: "www.shelterluv.com",
        pathname: "/profile-pictures/**",
      },
      {
        protocol: "https",
        hostname: "new.shelterluv.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
