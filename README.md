
# PDF EDITOR –  PROJECT PLAN & DOCUMENTATION

## 1. Project Overview

**Project Name:** PDF Editor

**Project Type:** Full Stack Web Application

**Project Category:** Document Management & PDF Processing

**Objective:**

To develop a web-based PDF management application where users can upload, preview, edit, merge, and delete PDF documents through a simple and responsive interface.

### Main Goals

- Provide an easy-to-use PDF management platform.
- Allow users to upload PDF documents.
- Display all uploaded PDF files.
- Preview PDF documents inside the application.
- Delete unwanted PDF files.
- Remove selected pages from PDF documents.
- Merge multiple PDF documents into one.
- Provide a responsive user interface.
- Deploy the application for public access.

---

# 2. Technology Stack

## Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| React.js | Component-based UI |
| Axios | API communication |
| PDF.js | PDF preview and rendering |
| pdf-lib | PDF editing and merging |
| Vite | Development and build tool |

## Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| Multer | PDF file uploads |
| File System (fs) | File operations |
| Path | File path management |
| CORS | Cross-origin communication |

## Deployment & Tools

| Tool | Purpose |
|---|---|
| Git | Version control |
| GitHub | Source code hosting |
| Render | Backend deployment |
| Vercel | Frontend deployment |
| Postman | API testing |
| VS Code | Development environment |

---

# 3. Application Features

## Feature 1: PDF Upload

### Description
Users can select and upload PDF documents from their local device.

### Functional Requirements
- Select PDF from the device.
- Validate file type.
- Validate file size.
- Upload file to backend.
- Store uploaded file.
- Display upload success or failure.
- Refresh the PDF list after successful upload.

### Frontend Responsibilities
- File selection.
- FormData creation.
- API request.
- Loading state.
- Error and success messages.

### Backend Responsibilities
- Receive uploaded file.
- Process file through Multer.
- Validate uploaded file.
- Generate a unique filename.
- Store file in uploads directory.
- Return upload response.

### Workflow

User selects PDF
    ↓
UploadPDF Component
    ↓
FormData
    ↓
Axios POST Request
    ↓
Express Upload Route
    ↓
Multer Middleware
    ↓
Upload Controller
    ↓
Uploads Directory
    ↓
Success Response
    ↓
Refresh PDF List

---

## Feature 2: Display Uploaded PDFs

### Description
Display all PDF documents available in the application's storage.

### Functional Requirements
- Fetch all available PDFs.
- Display filenames.
- Show loading state.
- Show an error if fetching fails.
- Show an empty state if no files exist.
- Provide actions for each PDF.

### Frontend Responsibilities
- Fetch PDF list.
- Store results in React state.
- Render PDF list.
- Handle empty and loading states.

### Backend Responsibilities
- Read uploads directory.
- Retrieve available filenames.
- Return file list as JSON.

### Workflow

Home Component
    ↓
fetchPDFs()
    ↓
GET /api/pdf
    ↓
Express Route
    ↓
getALLPDFs Controller
    ↓
fs.readdirSync()
    ↓
Return PDF filenames
    ↓
React State Update
    ↓
PDFList Component

---

## Feature 3: PDF Preview

### Description
Allow users to preview uploaded PDF documents without downloading them first.

### Functional Requirements
- Select a PDF.
- Load PDF using its URL.
- Display PDF pages.
- Navigate between pages.
- Display total page count.
- Support zoom functionality.
- Handle PDF loading errors.

### Technologies
- PDF.js
- Canvas API
- React useRef
- React useState
- React useEffect

### Workflow

User clicks Preview
    ↓
PDFList
    ↓
onPreview(filename)
    ↓
Home Component
    ↓
selectedPDF State
    ↓
PDFViewer
    ↓
getPDFUrl(filename)
    ↓
PDF.js getDocument()
    ↓
Load PDF
    ↓
Render PDF Page on Canvas

---

## Feature 4: PDF Delete

### Description
Allow users to delete unwanted PDF documents from the application.

### Functional Requirements
- Select a PDF for deletion.
- Display a confirmation before deletion.
- Send delete request.
- Remove file from storage.
- Refresh PDF list.
- Display success or error message.

### Workflow

User clicks Delete
    ↓
PDFList
    ↓
onDelete(filename)
    ↓
DELETE API Request
    ↓
Express Delete Route
    ↓
Delete Controller
    ↓
fs.unlink()
    ↓
File Removed
    ↓
Backend Response
    ↓
Refresh PDF List

---

## Feature 5: PDF Editing

### Description
Allow users to modify PDF documents by removing selected pages.

### Functional Requirements
- Select a PDF for editing.
- Load PDF document.
- Display page information.
- Select the page to remove.
- Remove selected page.
- Generate updated PDF.
- Download edited document.

### Technology
- pdf-lib
- PDFDocument.load()
- getPages()
- removePage()
- save()

### Workflow

User selects Edit
    ↓
PDFEditor Component
    ↓
Load Selected PDF
    ↓
pdf-lib
    ↓
Get PDF Pages
    ↓
Select Page
    ↓
Remove Selected Page
    ↓
Generate Updated PDF
    ↓
Download Edited PDF

---

## Feature 6: PDF Merge

### Description
Allow users to combine multiple PDF documents into one PDF file.

### Functional Requirements
- Select multiple PDF documents.
- Validate selected documents.
- Load each PDF.
- Copy pages from source PDFs.
- Combine pages into a new PDF.
- Generate merged PDF.
- Download merged document.

### Technology
- pdf-lib
- PDFDocument.create()
- PDFDocument.load()
- copyPages()
- addPage()
- save()

### Workflow

User selects multiple PDFs
    ↓
PDFMerger Component
    ↓
Load Selected PDFs
    ↓
Create New PDF Document
    ↓
Copy Pages from Source PDFs
    ↓
Add Pages to New Document
    ↓
Generate Merged PDF
    ↓
Download Final PDF

---

# 4. Frontend Architecture

## Suggested Folder Structure
```
Frontend/
└── Pdf-Editor/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── UploadPDF.jsx
    │   │   ├── PDFList.jsx
    │   │   ├── PDFViewer.jsx
    │   │   ├── PDFEditor.jsx
    │   │   └── PDFMerger.jsx
    │   │
    │   ├── pages/
    │   │   └── Home.jsx
    │   │
    │   ├── services/
    │   │   └── pdfServices.js
    │   │
    │   ├── styles/
    │   ├── App.jsx
    │   └── main.jsx
    │
    ├── package.json
    └── vite.config.js
```
## Main Component Responsibilities

### App.jsx
- Main application entry component.
- Renders the Home page.

### Home.jsx
- Main parent component.
- Manages uploaded PDFs.
- Manages selected PDF.
- Controls preview, edit, merge and delete actions.
- Communicates with child components.

### UploadPDF.jsx
- Handles file selection.
- Handles PDF upload.
- Displays upload status.

### PDFList.jsx
- Displays available PDF files.
- Provides preview, edit and delete actions.
- Provides access to merge functionality.

### PDFViewer.jsx
- Loads PDF document.
- Renders PDF pages.
- Handles page navigation and zoom.

### PDFEditor.jsx
- Loads selected PDF.
- Handles page removal.
- Generates edited PDF.

### PDFMerger.jsx
- Handles multiple PDF selections.
- Combines selected PDF documents.
- Generates merged PDF.

### pdfServices.js
- Centralizes API communication.
- Defines Axios instance.
- Provides upload, fetch, delete and PDF URL functions.

---

# 5. Backend Architecture

## Suggested Folder Structure
```
Backend/
├── config/
├── controllers/
│   └── pdfController.js
│
├── middleware/
│   └── upload.js
│
├── routes/
│   └── pdfRoutes.js
│
├── uploads/
│
├── app.js
├── package.json
└── .env
```
## Backend Responsibilities

### app.js
- Initialize Express.
- Configure middleware.
- Enable CORS.
- Parse JSON requests.
- Mount PDF routes.
- Start server.

### pdfRoutes.js
- Define PDF API endpoints.
- Connect routes to middleware and controllers.

### upload.js
- Configure Multer.
- Define storage destination.
- Generate unique filenames.
- Apply file upload limits.

### pdfController.js
- Handle PDF upload.
- Retrieve all PDFs.
- Retrieve individual PDFs.
- Delete PDFs.
- Return appropriate responses.

---

# 6. API Documentation

Base URL:

https://pdf-editor-2dhh.onrender.com/api/pdf

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /upload | Upload PDF |
| GET | / | Get all PDFs |
| GET | /:filename | Retrieve a PDF |
| DELETE | /:filename | Delete PDF |

## API 1: Upload PDF

**Method:** POST

**Endpoint:** `/upload`

**Body:** multipart/form-data

**Field Name:** `pdf`

**Expected Result:**
- PDF uploaded successfully.
- Backend returns file information.

## API 2: Get All PDFs

**Method:** GET

**Endpoint:** `/`

**Expected Result:**
- Return available PDF filenames.

## API 3: Get Single PDF

**Method:** GET

**Endpoint:** `/:filename`

**Expected Result:**
- Return requested PDF document.

## API 4: Delete PDF

**Method:** DELETE

**Endpoint:** `/:filename`

**Expected Result:**
- Delete requested PDF.
- Return deletion confirmation.

---

# 7. Application Data Flow

## Complete Application Flow

User
  ↓
React Frontend
  ↓
Home Component
  ↓
Individual Components
  ↓
PDF Services
  ↓
Axios
  ↓
Backend API
  ↓
Express Routes
  ↓
Middleware
  ↓
Controllers
  ↓
File System
  ↓
Backend Response
  ↓
React State Update
  ↓
Updated UI

---

# 8. UI/UX Requirements

## Design Goals
- Modern and professional interface.
- Silver-gray and dark-red color palette.
- Clean navigation.
- Consistent button sizes.
- Clear typography.
- Responsive layout.
- User-friendly PDF actions.

## Main UI Sections
1. Navigation Bar
2. Application Header
3. PDF Upload Section
4. Uploaded PDF List
5. PDF Preview Section
6. PDF Editing Interface
7. PDF Merge Interface
8. Footer

## Responsive Requirements
- Desktop layout.
- Tablet layout.
- Mobile layout.
- Responsive buttons.
- Scrollable PDF preview.
- Proper handling of long filenames.

---

# 9. Validation and Error Handling

## Upload Validation
- Only accept PDF files.
- Maximum file size: 10 MB (current backend upload limit).
- Handle empty file selection.
- Handle upload failures.
- Prevent invalid file uploads.

## Preview Validation
- Handle missing filenames.
- Handle invalid PDF files.
- Handle unavailable files.
- Handle PDF loading failures.

## Delete Validation
- Confirm deletion.
- Handle files that do not exist.
- Handle filesystem errors.

## Editing Validation
- Prevent invalid page selection.
- Prevent removing the last remaining page.
- Handle corrupted PDFs.
- Handle failed PDF generation.

## Merge Validation
- Require at least two PDFs.
- Validate every selected PDF.
- Handle corrupted documents.
- Handle failed merge operations.

---

# 10. Security and Production Considerations

## File Upload Security
- Validate MIME type and actual file signature.
- Restrict file size.
- Generate safe server-side filenames.
- Prevent path traversal.
- Avoid trusting user-provided filenames.
- Consider malware scanning for untrusted uploads.

## File Storage
Current implementation:
- Files are stored in the backend uploads directory.
- File operations use Node.js File System.

Production improvement:
- Use persistent cloud storage.
- Consider AWS S3 or compatible object storage.
- Implement file access controls.
- Add file cleanup policies.

## Additional Improvements
- Add authentication.
- Add user-specific document storage.
- Add rate limiting.
- Add request validation.
- Add centralized error handling.
- Add secure environment variables.

---

# 11. Deployment Architecture

## Frontend
- Hosted on Vercel.
- Built using Vite.
- Communicates with deployed backend through Axios.

## Backend
- Hosted on Render.
- Runs Express server.
- Exposes PDF API endpoints.

## Deployment Flow

GitHub Repository
    ↓
Frontend Deployment – Vercel
    ↓
Backend Deployment – Render
    ↓
Frontend API Configuration
    ↓
Production Application

## Important Production Limitation

The current backend uses local filesystem storage.

Render's ephemeral filesystem is not guaranteed to retain uploaded PDFs after restarts or redeployments.

For reliable production storage, migrate uploaded PDFs to persistent storage or cloud object storage.

---

# 12. Testing Plan

## Functional Testing

- [ ] Upload a valid PDF.
- [ ] Upload an invalid file.
- [ ] Test file size limit.
- [ ] Display uploaded PDFs.
- [ ] Preview a PDF.
- [ ] Navigate between PDF pages.
- [ ] Delete a PDF.
- [ ] Edit a PDF by removing a page.
- [ ] Merge multiple PDFs.
- [ ] Test empty PDF list.
- [ ] Test corrupted PDF.
- [ ] Test failed API requests.

## API Testing

- [ ] Test POST /upload.
- [ ] Test GET /.
- [ ] Test GET /:filename.
- [ ] Test DELETE /:filename.
- [ ] Verify HTTP status codes.
- [ ] Verify response data.
- [ ] Verify backend file storage.

## Deployment Testing

- [ ] Open deployed frontend.
- [ ] Verify backend connection.
- [ ] Test PDF upload in production.
- [ ] Test PDF preview in production.
- [ ] Test delete in production.
- [ ] Test editing and merging.
- [ ] Check browser console.
- [ ] Check backend logs.

---

# 13. Future Scope

Features that can be added in future versions:

1. PDF Compression
2. PDF to Image Conversion
3. Image to PDF Conversion
4. PDF Password Protection
5. PDF Password Removal (authorized documents only)
6. Page Rotation
7. Page Reordering
8. PDF Watermark
9. PDF Page Extraction
10. PDF Download History
11. User Authentication
12. User Dashboard
13. Cloud Storage
14. Drag-and-Drop Upload
15. Document Search and Filtering

---

# 14. Project Completion Criteria

The project can be considered functionally complete when:

- All core features work correctly.
- Frontend and backend communicate properly.
- PDF files can be uploaded and retrieved.
- Preview works for valid PDFs.
- Delete works correctly.
- PDF editing produces a valid output.
- PDF merging produces a valid output.
- Loading and error states are handled.
- The interface works on desktop and mobile.
- The deployed application works correctly.

---

# 15.  Project Summary

The PDF Editor is a full-stack web application built using React.js, Node.js and Express.js.

It allows users to upload, preview, manage, edit and merge PDF documents.

The frontend communicates with the backend through REST APIs using Axios. Multer handles file uploads, while Node.js File System handles file storage and retrieval.

PDF.js is used for rendering PDF documents, and pdf-lib is used for PDF modification and merging.

The application is deployed using Vercel for the frontend and Render for the backend.

**Project Status:** Core application developed and deployed.
