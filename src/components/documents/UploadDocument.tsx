"use client";

import { useEffect, useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

interface UploadDocumentProps {
  onUploadComplete: (file: File) => void;
}

const UploadDocument = ({ onUploadComplete }: UploadDocumentProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Validate PDF files.
  const validateFile = (file: File) => {
    const isPDF =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPDF) {
      setError("Only PDF documents are supported.");
      return false;
    }

    if (file.size === 0) {
      setError("The selected file is empty.");
      return false;
    }

    setError("");
    setSuccess(false);
    setProgress(0);
    setSelectedFile(file);

    return true;
  };

  // Handle file selection.
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      validateFile(file);
    }

    // Allow selecting the same file again.
    event.target.value = "";
  };

  // Handle drag and drop.
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);

    const files = event.dataTransfer.files;

    if (files.length > 1) {
      setError("Please upload only one document at a time.");
      return;
    }

    if (files.length === 1) {
      validateFile(files[0]);
    }
  };

  // Simulated upload progress.
  useEffect(() => {
    if (!uploading) return;

    const interval = setInterval(() => {
      setProgress((previous) => {
        const next = Math.min(previous + Math.random() * 12 + 5, 100);

        if (next >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            setUploading(false);
            setSuccess(true);

            if (selectedFile) {
              onUploadComplete(selectedFile);
            }
          }, 350);
        }

        return next;
      });
    }, 180);

    return () => clearInterval(interval);
  }, [uploading, selectedFile, onUploadComplete]);

  const startUpload = () => {
    if (!selectedFile || uploading) return;

    setError("");
    setSuccess(false);
    setProgress(0);
    setUploading(true);
  };

  const removeFile = () => {
    if (uploading) return;

    setSelectedFile(null);
    setProgress(0);
    setSuccess(false);
    setError("");
  };

  const formatSize = (bytes: number) => {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      {/* Section Heading */}
      <div className="mb-6">
        <h2 className="text-base font-semibold text-slate-900">
          Upload Document
        </h2>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Upload a PDF document to start analyzing its content.
        </p>
      </div>

      {/* Hidden File Input */}
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={handleFileChange}
        disabled={uploading}
      />

      {/* Upload Area */}
      {!selectedFile ? (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex min-h-52.5 flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-8 text-center transition ${
            dragging
              ? "border-blue-500 bg-blue-50"
              : "border-slate-200 bg-slate-50/70 hover:border-blue-300 hover:bg-blue-50/40"
          }`}
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <UploadCloud size={25} />
          </div>

          <h3 className="text-sm font-semibold text-slate-800">
            Drag and drop your PDF here
          </h3>

          <p className="mt-2 text-xs text-slate-500">
            Or browse files from your device
          </p>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            Browse Files
          </button>

          <p className="mt-4 text-[10px] text-slate-400">
            PDF files only · One document per upload
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          {/* Selected File */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
              <FileText size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800">
                {selectedFile.name}
              </p>

              <p className="mt-1 text-[11px] text-slate-500">
                {formatSize(selectedFile.size)} · PDF
              </p>
            </div>

            {!uploading && !success && (
              <button
                type="button"
                onClick={removeFile}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                aria-label="Remove selected file"
              >
                <X size={17} />
              </button>
            )}

            {success && <CheckCircle2 size={20} className="text-green-600" />}
          </div>

          {/* Progress */}
          {(uploading || success) && (
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-600">
                  {success ? "Upload completed" : "Uploading document..."}
                </span>

                <span className="text-xs font-semibold tabular-nums text-blue-600">
                  {Math.round(progress)}%
                </span>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-slate-200"
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Upload progress"
              >
                <div
                  className={`h-full rounded-full transition-[width] duration-200 ease-out ${
                    success ? "bg-green-500" : "bg-blue-600"
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-2 flex items-center gap-1.5">
                {success ? (
                  <>
                    <CheckCircle2 size={13} className="text-green-600" />
                    <span className="text-[11px] text-green-700">
                      Document uploaded successfully.
                    </span>
                  </>
                ) : (
                  <>
                    <LoaderCircle
                      size={13}
                      className="animate-spin text-blue-600"
                    />
                    <span className="text-[11px] text-slate-500">
                      Please wait while your document is being uploaded.
                    </span>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Upload Button */}
          {!uploading && !success && (
            <button
              type="button"
              onClick={startUpload}
              className="mt-5 w-full rounded-lg bg-blue-600 py-3 text-xs font-semibold text-white transition hover:bg-blue-700"
            >
              Upload Document
            </button>
          )}

          {success && (
            <button
              type="button"
              onClick={removeFile}
              className="mt-5 w-full rounded-lg border border-slate-200 bg-white py-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Upload Another Document
            </button>
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-3">
          <AlertCircle size={15} className="shrink-0 text-red-500" />
          <p className="text-xs text-red-600">{error}</p>
        </div>
      )}
    </section>
  );
};

export default UploadDocument;
