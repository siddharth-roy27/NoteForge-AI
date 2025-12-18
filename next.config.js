/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Ensure we're not doing static export
  output: undefined, // Explicitly not using 'export'
  // Disable static optimization for pages that use Supabase
  experimental: {
    // This ensures dynamic rendering is respected
  },
};

export default nextConfig;
