
import React, { useState } from "react";
import PDFMerger from "./PDFMerger";

function PDFList({ pdfs, onPreview, onDelete, onEdit, deletingFile }) {

    const [showMerger, setShowMerger] = useState(false);

    return (
        <div className="document-library">

            <div className="library-toolbar">
                <span>All documents</span>

                {pdfs.length >= 2 && (
                    <button
                        className="merge-button"
                        onClick={() => setShowMerger(true)}
                    >
                        + Merge PDFs
                    </button>
                )}
            </div>

            <div className="pdf-list">
                {pdfs.map((pdf, index) => (
                    <div className="pdf-item" key={pdf}>

                        <div className="pdf-card-top">
                            <div className="pdf-icon">PDF</div>
                            <span className="pdf-number">
                                DOCUMENT {String(index + 1).padStart(2, "0")}
                            </span>
                        </div>

                        <h3 title={pdf}>{pdf}</h3>

                        <div className="pdf-card-actions">
                            <button
                                className="primary-button"
                                onClick={() => onPreview(pdf.filename)}
                            >
                                Preview
                            </button>

                            <button
                                className="secondary-button"
                                onClick={() => onEdit(pdf)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-button"
                                onClick={() => onDelete(pdf)}
                                disabled={deletingFile === pdf}
                            >
                                {deletingFile === pdf ? "Deleting..." : "Delete"}
                            </button>
                        </div>

                    </div>
                ))}
            </div>

            {showMerger && (
                <PDFMerger
                    pdfs={pdfs}
                    onClose={() => setShowMerger(false)}
                />
            )}

        </div>
    );
}

export default PDFList;
