"use client";

import dynamic from "next/dynamic";
import { ResumeSkeleton } from "./resume-skeleton";

const PdfViewer = dynamic(() => import("./pdf-viewer"), {
  ssr: false,
  loading: () => <ResumeSkeleton />,
});

export default function PdfViewerClient() {
  return <PdfViewer />;
}
