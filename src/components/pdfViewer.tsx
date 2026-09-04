'use client';
import { useState, useEffect, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

type PdfViewerProps = {
  fileUrl: string;
};

export default function PdfViewer({ fileUrl }: PdfViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* window width / 2 */}
      <div ref={containerRef} className="w-[40vw] mx-auto">
        <Document
          file={fileUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={<p>Loading PDF...</p>}
          error={<p>Failed to load PDF.</p>}
        >
          <Page
            width={containerWidth || undefined}
            pageNumber={pageNumber}
            renderTextLayer
            renderAnnotationLayer
          />
        </Document>
      </div>

      {numPages > 0 && (
        <div className="flex justify-center py-2 gap-8 items-center">
          <a href={fileUrl} download style={{ textDecoration: 'none' }}>
            <button
              className="flex text-lg font-bold text-[#ff99c9] active:text-cyan-400 hover:text-cyan-400 px-4 py-2 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
              type="button"
            >
              View PDF
            </button>
          </a>
        </div>
      )}
    </div>
  );
}

// next and prev buttons, if needed
// <button className="flex text-lg font-bold text-[#ff99c9] hover:text-cyan-400 px-4 py-2 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md" disabled={pageNumber <= 1} onClick={() => setPageNumber((p) => p - 1)}>
//   Prev
// </button>
// <span>
//   Page {pageNumber} of {numPages}
// </span>
// <button className="flex text-lg font-bold text-[#ff99c9] hover:text-cyan-400 px-4 py-2 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md" disabled={pageNumber >= numPages} onClick={() => setPageNumber((p) => p + 1)}>
//   Next
// </button>
