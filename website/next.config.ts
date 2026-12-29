import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
