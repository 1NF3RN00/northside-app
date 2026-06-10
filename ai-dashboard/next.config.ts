import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/legal/InboxPilot",
        destination: "/legal/inboxpilot",
        permanent: true,
      },
      {
        source: "/legal/InboxPilot/:path*",
        destination: "/legal/inboxpilot/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
