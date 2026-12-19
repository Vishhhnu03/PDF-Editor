
import React, { useState } from "react";
import { uploadPDF } from "../services/pdfServices";

function UploadPDF({ onUploadSuccess }) {

    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleUpload = async () => {

        if (!file) {
            setMessage("Please select a PDF first.");
            return;
        }

        const formData = new FormData();
        formData.append("pdf", file);

        try {
            setLoading(true);
            setMessage("");

            const response = await uploadPDF(formData);

            setMessage(response.data.message);
            setFile(null);

            // Reset the actual file input
            document.getElementById("pdf-upload").value = "";

            await onUploadSuccess();

        } catch (error) {
            console.error("Upload error:", error);

            setMessage(
                error.response?.data?.message || "Upload failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="upload-container">

            <div className="upload-icon">↑</div>

            <div className="upload-content">
                <h3>Select your PDF document</h3>
                <p>Choose a PDF file from your device.</p>

                <input
                    id="pdf-upload"
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={(e) => {
                        setFile(e.target.files[0] || null);
                        setMessage("");
                    }}
                />

                {file && (
                    <p className="selected-file">
                        Selected: {file.name}
                    </p>
                )}

                <button
                    className="primary-button upload-button"
                    onClick={handleUpload}
                    disabled={loading}
                >
                    {loading ? "Uploading..." : "Upload PDF"}
                </button>

                {message && (
                    <p className="upload-message">{message}</p>
                )}
            </div>

        </div>
    );
}

export default UploadPDF;
