"use client";

import { useState } from "react";
import { UploadCloud, ChevronDown, AlertCircle } from "lucide-react";

import UploadDropzone from "./UploadDropzone";
import SelectedDocument from "./SelectedDocument";
import { clearWorkspaceId, getWorkspaceId } from "@/lib/workspace/workspace";
import { clearAllChatMessages, clearChatMessages } from "@/lib/chat/chat-storage";

const UploadDocument = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const [documentId, setDocumentId] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Select a PDF
  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setIsSubmitted(false);
    setDocumentId(null);
    setError("");
    setIsExpanded(true);
  };

  // Upload and ingest the selected PDF.
  const handleSubmit = async () => {
    if (!selectedFile || isUploading || isSubmitted) return;

    setIsUploading(true);
    setError("");

    try {
      const formData = new FormData();

      formData.append("file", selectedFile);
      formData.append("workspaceId", getWorkspaceId());

      const response = await fetch("/api/ingest", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to process the document.");
      }

      setDocumentId(result.document.documentId);
      setIsSubmitted(true);
    } catch (error) {
      console.error("[DOCIQ UPLOAD ERROR]:", error);

      setError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  // Clear an ingested document from the backend.
  const handleClear = async () => {
    if (isUploading || isClearing) return;

    // If the PDF hasn't been submitted, remove it locally only.
    if (!isSubmitted) {
      setSelectedFile(null);
      setDocumentId(null);
      setError("");
      setIsExpanded(true);
      return;
    }

    setIsClearing(true);
    setError("");

    try {
      const response = await fetch("/api/clear", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          workspaceId: getWorkspaceId(),
          documentId,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to clear the document.");
      }

      // Remove chat history
      const workspaceId = getWorkspaceId();

      clearChatMessages(workspaceId);

      // Reset frontend document state.
      setSelectedFile(null);
      setDocumentId(null);
      setIsSubmitted(false);
      setError("");
      setIsExpanded(true);

      // Remove the current workspace ID
      clearWorkspaceId();
      clearAllChatMessages();

      // Reload the page.
      window.location.reload();
    } catch (error) {
      console.error("[DOCIQ CLEAR ERROR]:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to clear the document.",
      );
    } finally {
      setIsClearing(false);
    }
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
              isUploading={isUploading}
              isClearing={isClearing}
              onSubmit={handleSubmit}
              onClear={handleClear}
            />
          )}

          {/* API Error */}
          {error && (
            <div className="flex items-start gap-2 rounded-lg bg-red-50 p-2.5">
              <AlertCircle size={14} className="mt-0.5 shrink-0 text-red-500" />
              <p className="wrap-break-words text-[11px] leading-4 text-red-600">
                {error}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UploadDocument;
