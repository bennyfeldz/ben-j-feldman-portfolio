"use client";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();

type Props = { src: string };

const MIN_SHARPNESS = 2;

const BlankPage = () => <div className="aspect-[8.5/11] w-full bg-white" />;

/** Every page of a PDF, sized to fit the space it's in. */
export default function PdfPages({ src }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container}>
      <Document
        file={src}
        suspense={false}
        onLoadSuccess={({ numPages }) => setPageCount(numPages)}
        loading={<BlankPage />}
        error={<p className="text-lg">The resume couldn&apos;t load here. Download it instead.</p>}
        externalLinkTarget="_blank"
        externalLinkRel="noopener"
        className="grid gap-6"
      >
        {width > 0 && pageCount > 0 ? (
          Array.from({ length: pageCount }, (_, index) => (
            <Page
              key={index}
              suspense={false}
              pageNumber={index + 1}
              width={width}
              devicePixelRatio={Math.max(MIN_SHARPNESS, window.devicePixelRatio)}
              loading={<BlankPage />}
            />
          ))
        ) : (
          <BlankPage />
        )}
      </Document>
    </div>
  );
}
