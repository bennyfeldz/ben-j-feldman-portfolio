"use client";

import dynamic from "next/dynamic";

/** Shows a PDF on the page. */
export const PdfViewer = dynamic(() => import("./pdf-pages"), {
  ssr: false,
  loading: () => <div className="aspect-[8.5/11] w-full bg-white" />,
});
