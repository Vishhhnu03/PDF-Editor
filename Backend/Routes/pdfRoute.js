const express = require("express")
const router = express.Router()


const upload = require("../middleware/uploadMiddleware");
const pdfController = require("../Controller/pdfController");




router.post("/upload",upload.single("pdf"), pdfController.uploadPDF);

router.get("/:filename", pdfController.getPDF);
router.get("/",pdfController.getALLPDFs);

router.delete("/:filename", pdfController.deletePDF);

module.exports =router;
