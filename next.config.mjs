const BUILD_ID = `build-${Date.now()}`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  generateBuildId: async () => BUILD_ID,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.stannscollegeforwomen.ac.in",
          },
        ],
        destination: "https://stannscollegeforwomen.ac.in/:path*",
        permanent: true,
      },
      {
        source: "/naacpeerteam",
        destination: "/naac-peer-team",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Ensure HTML pages are never served stale by CDNs/browsers with dead chunk links
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Pragma",
            value: "no-cache",
          },
          {
            key: "Expires",
            value: "0",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
