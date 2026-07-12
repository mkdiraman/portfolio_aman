import { useEffect, useRef, useState } from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls";
import { Download } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const Resume = () => {
  const [numPages, setNumPages] = useState(null);
  const [pageWidth, setPageWidth] = useState(null);
  const containerRef = useRef(null);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  // Desktop's #resume is w-fit (sized to the PDF's native width), so tracking
  // container width there would create a circular resize loop. Mobile's
  // window is a fixed-size full-screen sheet (see index.css), so only there
  // does the page need to shrink to fit an externally-fixed container width.
  useEffect(() => {
    const element = containerRef.current;
    if (!element || window.matchMedia("(min-width: 640px)").matches) return;

    const observer = new ResizeObserver(([entry]) => {
      setPageWidth(entry.contentRect.width - 32);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div id="window-header">
        <WindowControls target="resume" />
        <h2>Resume.pdf</h2>
        <a
          href="/files/AmandeepSingh_Resume_.pdf"
          download
          className="cursor-pointer"
          title="AmandeepSingh_Resume.pdf"
        >
          <Download className="icon" />
        </a>
      </div>
      <div
        ref={containerRef}
        className="overflow-y-auto max-h-[75vh] max-sm:max-h-full bg-neutral-100 p-4 flex flex-col items-center gap-4"
      >
        <Document
          file="/files/AmandeepSingh_Resume_.pdf"
          onLoadSuccess={onDocumentLoadSuccess}
          className="flex flex-col gap-4"
        >
          {Array.from(new Array(numPages || 0), (el, index) => (
            <Page
              key={`page_${index + 1}`}
              pageNumber={index + 1}
              width={pageWidth ?? undefined}
              renderTextLayer
              renderAnnotationLayer
              className="shadow-lg"
            />
          ))}
        </Document>
      </div>
    </>
  );
};
const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow;
