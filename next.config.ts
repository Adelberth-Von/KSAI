import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/business", destination: "/workspace", permanent: false },
      { source: "/setup", destination: "/workspace", permanent: false },
      { source: "/simulation", destination: "/exam-builder", permanent: false },
      { source: "/simulation/result", destination: "/exam-preview", permanent: false },
      { source: "/learn", destination: "/coverage-analysis", permanent: false },
      { source: "/tutorial", destination: "/", permanent: false },
      { source: "/history", destination: "/riwayat-paket", permanent: false },
      { source: "/history/:path*", destination: "/riwayat-paket", permanent: false },
    ];
  },
};

export default nextConfig;
