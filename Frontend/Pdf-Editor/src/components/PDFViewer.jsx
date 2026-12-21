import "../styles/PDFViewer.css";

import React, { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { getPDFUrl } from "../services/pdfServices";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

function PDFViewer({ filename, onClose }) {
    const canvasRef = useRef(null);
    const pdfRef = useRef(null);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [scale, setScale] = useState(1.2);
    const [error, setError] = useState("");

    useEffect(() => {
        let isActive = true;
        let loadingTask;

        const loadPDF = async () => {
            try {
                const pdfUrl = getPDFUrl(filename);

                console.log("Filename:", filename);
                console.log("PDF URL:", pdfUrl);

                loadingTask = pdfjsLib.getDocument({ url: pdfUrl });
                const pdf = await loadingTask.promise;

                if (!isActive) return;

                pdfRef.current = pdf;
                setTotalPages(pdf.numPages);

            } catch (err) {
                console.error("PDF LOAD ERROR:", err);
                console.error("Filename:", filename);
                console.error("PDF URL:", getPDFUrl(filename));

                if (isActive) {
                    setError(err.message || "Unable to load PDF");
                }
            }
        };

        if (filename) {
            loadPDF();
        }

        return () => {
            isActive = false;

            if (loadingTask) {
                loadingTask.destroy().catch(() => { });
            }

            pdfRef.current = null;
        };

    }, [filename]);
    useEffect(() => {
        let isActive = true;

        const renderPage = async () => {
            try {
                const pdf = pdfRef.current;
                if (!pdf || !canvasRef.current) return;

                const pdfPage = await pdf.getPage(page);
                if (!isActive) return;

                const viewport = pdfPage.getViewport({ scale });
                const canvas = canvasRef.current;
                const context = canvas.getContext("2d");

                canvas.width = viewport.width;
                canvas.height = viewport.height;

                await pdfPage.render({
                    canvas,
                    canvasContext: context,
                    viewport
                }).promise;
            } catch (err) {
                console.error(err);
                if (isActive) setError("Unable to render this page");
            }
        };

        renderPage();

        return () => {
            isActive = false;
        };
    }, [page, scale, totalPages]);

    if (!filename) return null;

    return (
        <div className="pdf-viewer">
            <button onClick={onClose}>Close</button>

            {error && <p>{error}</p>}

            <div className="pdf-controls">
                <button
                    disabled={page <= 1}
                    onClick={() => setPage(page - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {page} / {totalPages}
                </span>

                <button
                    disabled={page >= totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>

                <button onClick={() => setScale(s => Math.max(0.5, s - 0.2))}>
                    -
                </button>

                <button onClick={() => setScale(s => Math.min(3, s + 0.2))}>
                    +
                </button>
            </div>

            <canvas ref={canvasRef} />
        </div>
    );
}

export default PDFViewer;
