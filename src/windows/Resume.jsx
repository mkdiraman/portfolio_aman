import { useState } from "react";
import WindowWrapper from "../hoc/WindowWrapper";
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

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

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
      <div className="overflow-y-auto max-h-[75vh] bg-neutral-100 p-4 flex flex-col items-center gap-4">
        <Document
          file="/files/AmandeepSingh_Resume_.pdf"
          onLoadSuccess={onDocumentLoadSuccess}
          className="flex flex-col gap-4"
        >
          {Array.from(new Array(numPages || 0), (el,index) => (
            <Page
              key={`page_${index + 1}`}
              pageNumber={index + 1}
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
