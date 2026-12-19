
import React, { useState, useEffect } from "react";
import UploadPDF from "../components/UploadPDF";
import PDFList from "../components/PDFList";
import { getAllPDFs, deletePDF } from "../services/pdfServices";
import PDFViewer from "../components/PDFViewer";
import PDFEditor from "../components/PDFEditor";

function Home() {
    const [pdfs, setPdfs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [selectedPDF, setSelectedPDF] = useState(null);
    const [editingPDF, setEditingPDF] = useState(null);
    const [deletingFile, setDeletingFile] = useState(null);

    const fetchPDFs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getAllPDFs();
            setPdfs(response.data.files || []);

        } catch (error) {
            setError("Failed to fetch PDFs");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (filename) => {
        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${filename}?`
        );

        if (!confirmDelete) return;

        try {
            setDeletingFile(filename);
            setError("");

            await deletePDF(filename);

            if (selectedPDF === filename) {
                setSelectedPDF(null);
            }

            if (editingPDF === filename) {
                setEditingPDF(null);
            }

            await fetchPDFs();

        } catch (error) {
            console.error("Delete error:", error);
            setError(
                error.response?.data?.message || "Failed to delete PDF"
            );
        } finally {
            setDeletingFile(null);
        }
    };

    useEffect(() => {
        fetchPDFs();
    }, []);

    return (
        <div className="home">

            <section className="hero-section">
                <div className="hero-content">
                    <span className="eyebrow">YOUR PERSONAL DOCUMENT STUDIO</span>

                    <h1>
                        Documents deserve
                        <span> better management.</span>
                    </h1>

                    <p>
                        Upload, organize, preview and edit your PDF
                        documents in one simple workspace.
                    </p>
                </div>

                <div className="hero-decoration">
                    <div className="hero-file">
                        <span>PDF</span>
                        <div></div>
                        <div></div>
                        <div></div>
                    </div>
                </div>
            </section>

            <section className="upload-section" id="tools">
                <div className="section-heading">
                    <span className="section-kicker">GET STARTED</span>
                    <h2>Upload a document</h2>
                    <p>Add a PDF to your personal workspace.</p>
                </div>

                <UploadPDF onUploadSuccess={fetchPDFs} />
            </section>

            <section className="documents-section">
                <div className="documents-heading">
                    <div>
                        <span className="section-kicker">YOUR WORKSPACE</span>
                        <h2>My Documents</h2>
                        <p>Manage all your uploaded PDF files.</p>
                    </div>

                    <div className="document-count">
                        <strong>{pdfs.length}</strong>
                        <span>Documents</span>
                    </div>
                </div>

                {loading && (
                    <p className="status-message">Loading documents...</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!loading && pdfs.length === 0 && (
                    <div className="empty-state">
                        <h3>Your library is empty</h3>
                        <p>Upload your first PDF to get started.</p>
                    </div>
                )}

                {!loading && pdfs.length > 0 && (
                    <PDFList
                        pdfs={pdfs}
                        onPreview={setSelectedPDF}
                        onDelete={handleDelete}
                        onEdit={setEditingPDF}
                        deletingFile={deletingFile}
                    />
                )}
            </section>

            {selectedPDF && (
                <PDFViewer
                    filename={selectedPDF}
                    onClose={() => setSelectedPDF(null)}
                />
            )}

            {editingPDF && (
                <PDFEditor
                    filename={editingPDF}
                    onClose={() => setEditingPDF(null)}
                />
            )}

            <footer className="footer">
                <span>PDF VAULT</span>
                <p>A simpler way to manage your documents.</p>
            </footer>

        </div>
    );
}

export default Home;
