"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { Button } from "../button";
import "react-pdf/dist/Page/AnnotationLayer.css";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function PdfViewer() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [pageWidth, setPageWidth] = useState<number>(520);

  useEffect(() => {
    const updateWidth = () => {
      const containerWidth = wrapperRef.current?.clientWidth ?? 0;
      const w = Math.min(containerWidth, 800);

      setPageWidth(w);
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <div ref={wrapperRef} className="w-full flex justify-center">
      <div className="rounded-3xl p-1.5 border border-black/10 bg-zinc-950/5 dark:bg-white/5 dark:border-white/15">
        <div className="flex items-center justify-between px-3 pt-0.5 pb-2">
          <span className="text-sm leading-none font-mono text-secondary truncate">
            Harshil_Patel_Resume.pdf
          </span>

          <Button
            variant="link"
            size="lg"
            className="h-6 leading-none px-0 cursor-pointer text-secondary font-mono hover:text-primary"
            sound
            asChild
          >
            <a
              href="/Harshil_Patel_Resume.pdf"
              download="Harshil_Patel_Resume.pdf"
            >
              <DownloadSimpleIcon />
              Download Resume
            </a>
          </Button>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-xs dark:shadow-none">
          <Document
            file="/Harshil_Patel_Resume.pdf"
            loading={
              <p className="p-4 text-sm text-black/60 dark:text-white/60"></p>
            }
            error={
              <p className="p-4 text-sm text-red-500">Failed to load Resume</p>
            }
          >
            <Page
              pageNumber={1}
              width={pageWidth}
              renderTextLayer={false}
              renderAnnotationLayer={true}
            />
          </Document>
        </div>
      </div>
    </div>
  );
}
