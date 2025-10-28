/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: ['@react-bottom-sheet/core'],
};

module.exports = nextConfig;
