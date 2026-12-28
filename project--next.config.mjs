/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  reactCompiler: true,
  // Newer Next versions add an AGENTS.md file during `npm run dev`. Not needed here.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
