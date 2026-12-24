import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Plain HTML in `out/`, served by Caddy. There is no Node process in production.
  output: 'export',
  images: { unoptimized: true },
  experimental: {
    // Each language has its own root layout, so the 404 page needs a document of its own.
    globalNotFound: true,
  },
};

export default nextConfig;
