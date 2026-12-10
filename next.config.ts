import type { NextConfig } from "next";

const pagesBuild = process.env.PAGES_BUILD === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  ...(pagesBuild ? { output: "export", trailingSlash: true } : {}),
};

export default nextConfig;
