
import React, { useRef, useState } from "react";
import { Upload, FileText, X, AlertCircle } from "lucide-react";

function UploadModal({
  isOpen,
  onClose,
  onAddDocument,
  isUploading,
  uploadProgress,
  uploadError,
}) {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  if (!isOpen) return null;

  const validateFile = (file) => {
    setError("");
    setSelectedFile(null);

    if (!file) return;

    const isPDF =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPDF) {
      setError("Only PDF files are allowed.");
      return;
    }

    const maxSize = 20 * 1024 * 1024;

    if (file.size > maxSize) {
      setError("File size must be less than 20 MB.");
      return;
    }

    setSelectedFile(file);
  };


  const inspectFile = async () => {
  if (!selectedFile) return;

  console.log("File name:", selectedFile.name);
  console.log("File size:", selectedFile.size);
  console.log("MIME type:", selectedFile.type);

  const buffer = await selectedFile.arrayBuffer();

  console.log("Binary size:", buffer.byteLength);

  const formData = new FormData();

  formData.append("file", selectedFile);
  formData.append("documentName", selectedFile.name);

  for (const [key, value] of formData.entries()) {
    console.log(key, value);
  }
};

  const handleFileChange = (event) => {
    validateFile(event.target.files[0]);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    validateFile(event.dataTransfer.files[0]);
  };

  const handleAddDocument = () => {
    if (!selectedFile) return;

    onAddDocument(selectedFile);
    setSelectedFile(null);
    setError("");
  };

  const handleClose = () => {
    setSelectedFile(null);
    setError("");
    onClose();
  };

  const formatFileSize = (bytes) => {
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div
        className="upload-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>Upload PDF</h2>
            <button
  onClick={inspectFile}
  disabled={!selectedFile}
>
  Inspect File
</button>
            <p>Add a document to start asking questions.</p>
          </div>

          <button className="modal-close" onClick={handleClose}>
            <X size={20} />
          </button>
        </div>

        <div
          className={`drop-zone ${isDragging ? "dragging" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <div className="upload-icon">
            <Upload size={27} />
          </div>

          <h3>Drag and drop your PDF here</h3>
          <p>or browse files from your computer</p>

          <button
            className="browse-button"
            onClick={() => fileInputRef.current.click()}
          >
            Browse Files
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            hidden
            onChange={handleFileChange}
          />

          <span className="upload-limit">
            PDF only · Maximum file size: 20 MB
          </span>
        </div>

        {error && (
          <div className="upload-error">
            <AlertCircle size={17} />
            {error}
          </div>
        )}

        {selectedFile && (
          <div className="selected-file">
            <div className="selected-file-icon">
              <FileText size={22} />
            </div>

            <div className="selected-file-info">
              <strong>{selectedFile.name}</strong>
              <span>{formatFileSize(selectedFile.size)}</span>
            </div>

            <button
              className="remove-file-button"
              onClick={() => setSelectedFile(null)}
            >
              <X size={17} />
            </button>
          </div>
        )}

        <div className="modal-actions">
          <button className="cancel-button" onClick={handleClose}>
            Cancel
          </button>

          <button
            onClick={handleAddDocument}
            disabled={!selectedFile || isUploading}
          >
            {isUploading ? "Uploading..." : "Upload PDF"}
          </button>
        </div>

              {isUploading && (
        <div>
          <p>Uploading: {uploadProgress}%</p>

          <progress
            value={uploadProgress}
            max="100"
          />
        </div>
      )}

      {uploadError && (
        <p className="upload-error">{uploadError}</p>
      )}
      </div>
    </div>
  );
}

export default UploadModal;
