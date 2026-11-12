import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Build a static site into out/ (no Node server at runtime)
  output: 'export',
  // The image optimizer needs a server, so static export serves images as-is
  images: { unoptimized: true },
}

export default nextConfig
