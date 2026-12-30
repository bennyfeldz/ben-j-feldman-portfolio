import type { NextConfig } from "next";

// The Studio shows the site in its "Edit website" tab. No other site can.
const STUDIO_ORIGINS = ["https://benjfeldman.sanity.studio", "https://www.sanity.io"];
if (process.env.NODE_ENV === "development") STUDIO_ORIGINS.push("http://localhost:3333");

const CONTENT_SECURITY_POLICY = [
  `frame-ancestors 'self' ${STUDIO_ORIGINS.join(" ")}`,
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: ["192.168.*.*"],
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    },
  ],
  // PDFs come through the site because Sanity only shares them with approved domains.
  rewrites: async () => [
    {
      source: "/files/:file([\\w-]+\\.pdf)",
      destination: "https://cdn.sanity.io/files/kaijv7dn/production/:file",
    },
  ],
  // The version of the PDF reader that works in older browsers.
  turbopack: {
    resolveAlias: {
      "pdfjs-dist": "pdfjs-dist/legacy/build/pdf.mjs",
      "pdfjs-dist/web/pdf_viewer.mjs": "pdfjs-dist/legacy/web/pdf_viewer.mjs",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/kaijv7dn/**",
      },
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      { protocol: "https", hostname: "i.vimeocdn.com", pathname: "/video/**" },
    ],
  },
};

export default nextConfig;
