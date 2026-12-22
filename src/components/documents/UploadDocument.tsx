"use client";

import { useState } from "react";
import { UploadCloud, ChevronDown } from "lucide-react";

import UploadDropzone from "./UploadDropzone";
import SelectedDocument from "./SelectedDocument";

const UploadDocument = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setIsSubmitted(false);
    setIsExpanded(true);
  };

  const handleSubmit = () => {
    if (!selectedFile || isSubmitted) return;

    // TODO: Connect document processing API here.
    // Pass selectedFile to your backend.

    setIsSubmitted(true);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setIsSubmitted(false);
    setIsExpanded(true);
  };

  return (
    <div className="space-y-3">
      {/* Upload Toggle */}
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-[13px] font-semibold transition ${
          isExpanded
            ? "bg-blue-50 text-blue-700"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        <span className="flex items-center gap-2.5">
          <UploadCloud size={17} />
          {selectedFile ? "Document Upload" : "Upload Document"}
        </span>

        <ChevronDown
          size={16}
          className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
        />
      </button>

      {/* Expandable Upload Section */}
      {isExpanded && (
        <div className="min-w-0 space-y-3 rounded-xl border border-slate-200 bg-white p-3">
          {!selectedFile ? (
            <UploadDropzone onFileSelect={handleFileSelect} />
          ) : (
            <SelectedDocument
              file={selectedFile}
              isSubmitted={isSubmitted}
              onSubmit={handleSubmit}
              onClear={handleClear}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default UploadDocument;
