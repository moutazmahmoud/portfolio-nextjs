import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Arabic is the default locale.
    return [{ source: "/", destination: "/ar", permanent: false }];
  },
};

export default nextConfig;
