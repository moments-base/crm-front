import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/customers",
        destination: "http://localhost:8080/api/customers",
      },
      {
        source: "/api/customers/:path*",
        destination: "http://localhost:8080/api/customers/:path*",
      },
      {
        source: "/api/auth/:path*",
        destination: "http://localhost:8080/api/auth/:path*",
      },
    ];
  },
};

export default nextConfig;
