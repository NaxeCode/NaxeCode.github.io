/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  env: { NEXT_PUBLIC_PAGES_BUILD: process.env.GITHUB_ACTIONS ?? 'false' },
  images: {
    unoptimized: true,
  },
  basePath: '',
  trailingSlash: true,
  transpilePackages: ['@stargazers-stella/cosmic-ui'],
};

export default nextConfig;
