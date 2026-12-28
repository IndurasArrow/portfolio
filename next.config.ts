import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/**
 * The address Vercel gave the project before it had a domain. It still
 * answers, so every request to it is sent on to the same page on the real
 * domain; otherwise search engines find two copies of the site.
 */
const oldHost = "portfolio-five-mauve-38.vercel.app";
const home = "https://www.divyanshmaewal.com";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: oldHost }],
        destination: `${home}/:path*`,
        permanent: true,
      },
      // Every case study and service has a page; the lists of them are
      // sections of the home page. An address trimmed back to /work or
      // /services lands on the list, not on "page not found".
      { source: "/work", destination: "/#work", permanent: false },
      { source: "/services", destination: "/#services", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
