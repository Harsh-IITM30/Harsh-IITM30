import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  // static export → plain files in out/ for Cloudflare Pages (no Node server needed)
  output: "export",
  // the image optimiser needs a server; media is already web-sized
  images: { unoptimized: true },
  // GitHub Pages serves the site from /<repo>; empty for root hosting (Cloudflare, custom domain)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
