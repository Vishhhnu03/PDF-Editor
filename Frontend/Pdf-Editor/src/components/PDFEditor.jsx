
import React, { useEffect, useRef, useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";
import { getPDFUrl } from "../services/pdfServices";

function PDFEditor({ filename, onClose }) {
    const pdfRef = useRef(null);

    const [totalPages, setTotalPages] = useState(0);
    const [pageNumber, setPageNumber] = useState("");
    const [message, setMessage] = useState("");
    const [pageOrder, setPageOrder] = useState("");

    useEffect(() => {
        const loadPDF = async () => {
            try {
                const response = await fetch(getPDFUrl(filename));

                if (!response.ok) {
                    throw new Error("PDF loading failed");
                }

                const bytes = await response.arrayBuffer();
                const pdf = await PDFDocument.load(bytes);

                pdfRef.current = pdf;
                setTotalPages(pdf.getPageCount());
            } catch (error) {
                setMessage(error.message);
            }
        };

        if (filename) loadPDF();

        return () => {
            pdfRef.current = null;
        };
    }, [filename]);



    //     DELETE PAGES


    const deletePage = () => {
        const pagesToDelete = pageNumber
            .split(",")
            .map(num => Number(num.trim()));

        // Validate input
        if (
            pagesToDelete.some(page =>
                !Number.isInteger(page) ||
                page < 1 ||
                page > totalPages
            ) ||
            new Set(pagesToDelete).size !== pagesToDelete.length ||
            pagesToDelete.length === 0
        ) {
            setMessage("Enter valid page numbers");
            return;
        }

        if (pagesToDelete.length >= totalPages) {
            setMessage("At least one page must remain");
            return;
        }

        // Delete from highest index to lowest
        pagesToDelete
            .sort((a, b) => b - a)
            .forEach(page => {
                pdfRef.current.removePage(page - 1);
            });

        setTotalPages(pdfRef.current.getPageCount());
        setPageNumber("");

        setMessage(`${pagesToDelete.length} pages deleted successfully`);
    };

    //RE ORDER PAGES


    const reorderPages = async () => {
        try {
            const order = pageOrder.split(",").map(Number);

            // Validate page order
            if (
                order.length !== totalPages ||
                order.some(page =>
                    !Number.isInteger(page) ||
                    page < 1 ||
                    page > totalPages
                ) ||
                new Set(order).size !== totalPages
            ) {
                setMessage("Enter every page number exactly once");
                return;
            }

            const newPDF = await PDFDocument.create();

            const copiedPages = await newPDF.copyPages(
                pdfRef.current,
                order.map(page => page - 1)
            );

            copiedPages.forEach(page => newPDF.addPage(page));

            pdfRef.current = newPDF;

            setMessage("Pages reordered successfully!");

        } catch (error) {
            console.error(error);
            setMessage("Reordering failed");
        }
    };




    const downloadPDF = async () => {
        try {
            const bytes = await pdfRef.current.save();

            const blob = new Blob([bytes], {
                type: "application/pdf"
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = `edited-${filename}`;
            link.click();

            URL.revokeObjectURL(url);
        } catch (error) {
            setMessage("Download failed");
        }
    };

    const rotatePage = (angle) => {
        const page = Number(pageNumber);

        if (
            !Number.isInteger(page) ||
            page < 1 ||
            page > totalPages
        ) {
            setMessage("Enter a valid page number");
            return;
        }

        const selectedPage = pdfRef.current.getPage(page - 1);

        const currentAngle = selectedPage.getRotation().angle;

        selectedPage.setRotation(
            degrees((currentAngle + angle) % 360)
        );

        setMessage(`Page ${page} rotated successfully`);
    };

    if (!filename) return null;

    return (
        <div className="pdf-editor">
            <h2>PDF Editor</h2>

            <p>Total Pages: {totalPages}</p>

            <input
                type="text"
                placeholder="Example: 2, 4, 5"
                value={pageNumber}
                onChange={(e) => setPageNumber(e.target.value)}
            />

            <button onClick={deletePage}>
                Delete Pages
            </button>

            <h3>Reorder Pages</h3>

            <input
                type="text"
                placeholder="Example: 3,1,2"
                value={pageOrder}
                onChange={(e) => setPageOrder(e.target.value)}
            />

            <button onClick={reorderPages}>
                Reorder Pages
            </button>

            <button onClick={downloadPDF}>
                Download Modified PDF
            </button>


            <button onClick={() => rotatePage(90)}>
                Rotate 90°
            </button>

            <button onClick={() => rotatePage(180)}>
                Rotate 180°
            </button>

            <button onClick={() => rotatePage(270)}>
                Rotate 270°
            </button>

            <button onClick={onClose}>
                Close
            </button>

          

            <p>{message}</p>
        </div>
    );
}

export default PDFEditor;
