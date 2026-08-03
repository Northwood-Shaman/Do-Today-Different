import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Grounded Awakening temporarily offline (Aug 2026) — pages preserved in
      // app/_courses. Remove this redirect when the course comes back.
      {
        source: "/courses/:path*",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
