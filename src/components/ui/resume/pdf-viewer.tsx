"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { Button } from "../button";
import { ResumePageSkeleton } from "./resume-skeleton";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function PdfViewer() {
  const pdfBoxRef = useRef<HTMLDivElement | null>(null);
  const [pageWidth, setPageWidth] = useState<number>(0);

  useEffect(() => {
    const el = pdfBoxRef.current;
    if (!el) return;

    const updateWidth = () => {
      const w = Math.min(el.clientWidth, 800);
      if (w > 0) setPageWidth(w);
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-200 rounded-3xl p-1.5 border border-black/10 bg-zinc-950/5 dark:bg-white/5 dark:border-white/15">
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

        <div
          ref={pdfBoxRef}
          className="w-full rounded-2xl overflow-hidden shadow-xs dark:shadow-none"
        >
          {pageWidth === 0 ? (
            <ResumePageSkeleton />
          ) : (
            <Document
              file="/Harshil_Patel_Resume.pdf"
              loading={<ResumePageSkeleton />}
              error={
                <p className="p-4 text-sm text-red-500">
                  Failed to load Resume
                </p>
              }
            >
              <Page
                pageNumber={1}
                width={pageWidth}
                loading={<ResumePageSkeleton />}
                renderTextLayer={false}
                renderAnnotationLayer={true}
              />
            </Document>
          )}
        </div>
      </div>
    </div>
  );
}
