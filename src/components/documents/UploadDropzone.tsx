"use client";

import { useRef, useState } from "react";
import { UploadCloud, FileText, AlertCircle } from "lucide-react";

interface UploadDropzoneProps {
  onFileSelect: (file: File) => void;
}

const MAX_FILE_SIZE = 20 * 1024 * 1024;

const UploadDropzone = ({ onFileSelect }: UploadDropzoneProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const validateFile = (file: File) => {
    const isPDF =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPDF) {
      setError("Only PDF files are supported.");
      return;
    }

    if (file.size === 0) {
      setError("The selected file is empty.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("PDF file size must not exceed 20 MB.");
      return;
    }

    setError("");
    onFileSelect(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const files = event.dataTransfer.files;

    if (files.length > 1) {
      setError("Please select only one PDF at a time.");
      return;
    }

    if (files.length === 1) {
      validateFile(files[0]);
    }
  };

  return (
    <div className="min-w-0 space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) validateFile(file);

          event.target.value = "";
        }}
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setIsDragging(false);
          }
        }}
        onDrop={handleDrop}
        className={`flex min-w-0 flex-col items-center rounded-lg border-2 border-dashed px-3 py-6 text-center transition ${
          isDragging
            ? "border-blue-500 bg-blue-50"
            : "border-slate-200 bg-slate-50 hover:border-blue-300"
        }`}
      >
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <UploadCloud size={21} />
        </div>

        <p className="text-xs font-semibold text-slate-800">Upload your PDF</p>

        <p className="mt-1 text-[10px] leading-4 text-slate-500">
          Drag and drop your document here
        </p>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-3 w-full rounded-lg bg-blue-600 px-3 py-2.5 text-[11px] font-semibold text-white transition hover:bg-blue-700"
        >
          Browse Files
        </button>

        <div className="mt-3 flex items-center gap-1.5 text-[9px] text-slate-400">
          <FileText size={12} />
          PDF only · One file
        </div>
      </div>

      {error && (
        <div className="flex min-w-0 items-start gap-2 rounded-lg bg-red-50 p-2.5">
          <AlertCircle size={14} className="mt-0.5 shrink-0 text-red-500" />
          <p className="wrap-break-words text-[10px] leading-4 text-red-600">
            {error}
          </p>
        </div>
      )}
    </div>
  );
};

export default UploadDropzone;
