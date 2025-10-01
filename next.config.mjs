/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: "export",
  generateBuildId: async () => String(Date.now()),
  webpack: (config) => {
    config.optimization.moduleIds = "deterministic";
    config.output.chunkFilename = "static/chunks/[name].[contenthash].js";
    config.output.hotUpdateChunkFilename = "static/webpack/[id].[fullhash].hot-update.js";
    return config;
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  }
};

export default nextConfig;
