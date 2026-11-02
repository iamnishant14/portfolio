/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Build a static site into out/ (no Node server at runtime)
  output: 'export',
  // The image optimizer needs a server, so static export serves images as-is
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
