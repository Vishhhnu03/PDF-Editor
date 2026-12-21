const path = require("path");
const fs = require("fs");




const uploadPDF = (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF file"
            });


        }
        res.status(201).json({
            success: true,
            message: "Pdf Uploaded successfully!",
            file: {
                originalName: req.file.originalName,
                fileName: req.file.fileName,
                fileSize: req.file.size,
                filePath: req.file.path

            }
        });

    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "pdf upload failed",
            error: error.message
        })

    }
};

const getPDF = (req, res) => {
    try {
        const filename = req.params.filename;

        const filePath = path.join(
            __dirname,
            "../uploads",
            filename
        );

        res.sendFile(filePath, (err) => {
            if (err && !res.headersSent) {
                res.status(404).json({
                    success: false,
                    message: "PDF not found"
                });
            }
        });

    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getALLPDFs = (req, res) => {
    try {
        const uploadPath = path.join(__dirname, "../uploads");

        const files = fs.readdirSync(uploadPath);

        res.status(200).json({
            success: true,
            totalFiles: files.length,
            files: files
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "failed to fetch PDFs",
            error: error.message
        });
    }

};

const deletePDF = async (req, res) => {
    try {
        const filename = req.params.filename;

        if (path.basename(filename) !== filename) {
            return res.status(400).json({
                success: false,
                message: "Invalid filename"
            });

        }

        const filePath = path.join(
            __dirname,
            "../uploads",
            filename
        );

        await fs.promises.unlink(filePath);

        res.status(200).json({
            success: true,
            message: "PDf deleted successfully!",

        });

    }
    catch (error) {
    console.log("DELETE ERROR:", error);
    console.log("ERROR CODE:", error.code);

    res.status(error.code === "ENOENT" ? 404 : 500).json({
        success: false,
        message: error.code === "ENOENT"
            ? "PDF not found"
            : "Failed to delete PDF",
        error: error.message
    });
}
};






module.exports = { uploadPDF, getPDF, getALLPDFs, deletePDF };