import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ExternalLink, Loader2, ZoomIn, ZoomOut } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCanvasViewerProps {
  source: string;
  title: string;
  fileName?: string;
}

function dataUrlToBytes(dataUrl: string): Uint8Array {
  const commaIdx = dataUrl.indexOf(',');
  const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  const binStr = atob(base64);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) {
    bytes[i] = binStr.charCodeAt(i);
  }
  return bytes;
}

export const PdfCanvasViewer: React.FC<PdfCanvasViewerProps> = ({
  source,
  title,
  fileName,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(860);
  const [loading, setLoading] = useState(true);
  const [errorFallback, setErrorFallback] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateWidth = () => {
      const w = el.clientWidth;
      if (w > 120) setContainerWidth(Math.max(240, w - 40));
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let activeTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
    let activeDoc: pdfjsLib.PDFDocumentProxy | null = null;

    const loadPdf = async () => {
      setLoading(true);
      setErrorFallback(false);
      setPdfDoc(null);
      setNumPages(0);

      try {
        let task: pdfjsLib.PDFDocumentLoadingTask;
        if (source.startsWith('data:application/pdf')) {
          const bytes = dataUrlToBytes(source);
          task = pdfjsLib.getDocument({ data: bytes });
        } else {
          const resp = await fetch(source);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const buf = await resp.arrayBuffer();
          task = pdfjsLib.getDocument({ data: new Uint8Array(buf) });
        }
        activeTask = task;

        const doc = await task.promise;
        if (cancelled) {
          await doc.cleanup();
          await task.destroy();
          return;
        }
        activeDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      } catch {
        if (!cancelled) setErrorFallback(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      if (activeDoc) {
        activeDoc.cleanup().catch(() => undefined);
      }
      if (activeTask) {
        activeTask.destroy().catch(() => undefined);
      }
    };
  }, [source]);

  return (
    <div className="flex flex-col gap-3">
      {/* PDF Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9]">
        <div className="text-xs sm:text-sm font-semibold text-[#1B4332]">
          {fileName || title}
          {numPages > 0 && (
            <span className="ml-2 font-mono text-xs text-[#40594D]">({numPages} Halaman)</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
            aria-label="Perkecil PDF"
            className="p-1.5 rounded-lg bg-white border border-[#D8CEB4] text-[#1B4332] hover:bg-[#F7F0DB]"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono tabular-nums w-12 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))))}
            aria-label="Perbesar PDF"
            className="p-1.5 rounded-lg bg-white border border-[#D8CEB4] text-[#1B4332] hover:bg-[#F7F0DB]"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <a
            href={source}
            download={fileName || 'materi-nusaquest.pdf'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1B4332] text-[#FDF6E3] text-xs font-semibold hover:bg-[#143325]"
          >
            Unduh / Buka <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Rendered Pages Area */}
      <div
        ref={containerRef}
        className="w-full h-[72vh] min-h-[500px] overflow-auto rounded-xl border border-[#E5DEC9] bg-[#E8E2CF] p-3 sm:p-5 flex flex-col items-center gap-4"
      >
        {loading && (
          <div className="my-auto flex flex-col items-center gap-2 text-sm font-medium text-[#1B4332]">
            <Loader2 className="w-7 h-7 animate-spin text-[#D97706]" />
            <span>Memuat halaman PDF...</span>
          </div>
        )}

        {!loading && errorFallback && (
          <iframe
            title={title}
            src={source}
            className="w-full h-full min-h-[540px] rounded-lg bg-white border-0"
          />
        )}

        {!loading &&
          !errorFallback &&
          pdfDoc &&
          Array.from({ length: numPages }, (_, idx) => (
            <PdfPageCanvas
              key={`${source}-${idx + 1}`}
              pdfDoc={pdfDoc}
              pageNumber={idx + 1}
              targetWidth={containerWidth}
              zoom={zoom}
            />
          ))}
      </div>
    </div>
  );
};

interface PdfPageCanvasProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  targetWidth: number;
  zoom: number;
}

const PdfPageCanvas: React.FC<PdfPageCanvasProps> = ({
  pdfDoc,
  pageNumber,
  targetWidth,
  zoom,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    const renderPage = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const page = await pdfDoc.getPage(pageNumber);
      if (cancelled) return;

      const unscaledViewport = page.getViewport({ scale: 1 });
      const fitScale = Math.max(0.5, targetWidth / unscaledViewport.width) * zoom;
      const viewport = page.getViewport({ scale: fitScale });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      renderTask = page.render({
        canvasContext: ctx,
        viewport,
        canvas,
      });
      try {
        await renderTask.promise;
      } catch {
        // Ignore cancelled render errors on zoom/unmount
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) renderTask.cancel();
    };
  }, [pdfDoc, pageNumber, targetWidth, zoom]);

  return (
    <div className="bg-white shadow-md rounded-md overflow-hidden shrink-0">
      <canvas ref={canvasRef} className="block" />
    </div>
  );
};
