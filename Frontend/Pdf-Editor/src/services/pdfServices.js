import axios from "axios";

const API = axios.create({
    baseURL: "https://pdf-editor-2dhh.onrender.com/api/pdf"
});

// Upload PDF
export const uploadPDF = (formData) => {
    return API.post("/upload", formData);
};

// Get all PDFs
export const getAllPDFs = () => {
    return API.get("/");
};

// Delete PDF
export const deletePDF = (filename) => {
    return API.delete(`/${encodeURIComponent(filename)}`);
};

// Get PDF preview URL
export const getPDFUrl = (filename) => {
    return `${API.defaults.baseURL}/${encodeURIComponent(filename)}`;
};