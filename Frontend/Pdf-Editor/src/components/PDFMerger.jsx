
import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { getPDFUrl } from "../services/pdfServices";

function PDFMerger({ pdfs, onClose }) {
    const [selectedPDFs, setSelectedPDFs] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSelect = (filename) => {
        setSelectedPDFs(prev =>
            prev.includes(filename)
                ? prev.filter(file => file !== filename)
                : [...prev, filename]
        );
    };

    const mergePDFs = async () => {
        if (selectedPDFs.length < 2) {
            setMessage("Select at least 2 PDFs");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            const mergedPDF = await PDFDocument.create();

            for (const filename of selectedPDFs) {
                const response = await fetch(getPDFUrl(filename));

                if (!response.ok) {
                    throw new Error(`Failed to load ${filename}`);
                }

                const bytes = await response.arrayBuffer();
                const sourcePDF = await PDFDocument.load(bytes);

                const pages = await mergedPDF.copyPages(
                    sourcePDF,
                    sourcePDF.getPageIndices()
                );

                pages.forEach(page => mergedPDF.addPage(page));
            }

            const mergedBytes = await mergedPDF.save();

            const blob = new Blob([mergedBytes], {
                type: "application/pdf"
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "merged-document.pdf";
            link.click();

            URL.revokeObjectURL(url);

            setMessage("PDFs merged successfully!");
        } catch (error) {
            console.error(error);
            setMessage(error.message || "Merge failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pdf-merger">
            <h2>Merge PDFs</h2>

            {pdfs.map(filename => (
                <label key={filename} style={{ display: "block" }}>
                    <input
                        type="checkbox"
                        checked={selectedPDFs.includes(filename)}
                        onChange={() => handleSelect(filename)}
                    />
                    {filename}
                </label>
            ))}

            <p>Selected: {selectedPDFs.length}</p>

            <button onClick={mergePDFs} disabled={loading}>
                {loading ? "Merging..." : "Merge & Download"}
            </button>

            <button onClick={onClose}>Close</button>

            <p>{message}</p>
        </div>
    );
}

export default PDFMerger;
