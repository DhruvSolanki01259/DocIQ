"use client";

import {
  FileText,
  CheckCircle2,
  Trash2,
  ArrowUpRight,
  FileCheck2,
} from "lucide-react";

interface SelectedDocumentProps {
  file: File;
  isSubmitted: boolean;
  isUploading: boolean;
  isClearing: boolean;
  onSubmit: () => void;
  onClear: () => void;
}

const formatFileSize = (bytes: number) => {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const SelectedDocument = ({
  file,
  isSubmitted,
  isUploading,
  isClearing,
  onSubmit,
  onClear,
}: SelectedDocumentProps) => {
  return (
    <div className="min-w-0 space-y-3">
      {/* File Details */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
            <FileText size={19} />
          </div>

          <div className="min-w-0 flex-1">
            <p
              title={file.name}
              className="break-all text-[11px] font-semibold leading-4 text-slate-800"
            >
              {file.name}
            </p>

            <p className="mt-1 text-[10px] text-slate-500">
              {formatFileSize(file.size)}
            </p>

            <p className="mt-1 text-[10px] text-slate-400">PDF Document</p>
          </div>

          {isSubmitted && (
            <CheckCircle2 size={17} className="shrink-0 text-green-600" />
          )}
        </div>

        <div className="mt-3 border-t border-slate-200 pt-3">
          <p className="text-[10px] text-slate-500">Document Status</p>

          <div
            className={`mt-1.5 flex items-center gap-1.5 text-[11px] font-medium ${
              isSubmitted ? "text-green-700" : "text-blue-700"
            }`}
          >
            {isSubmitted ? (
              <>
                <CheckCircle2 size={13} />
                Submitted
              </>
            ) : (
              <>
                <FileCheck2 size={13} />
                Ready to submit
              </>
            )}
          </div>
        </div>
      </div>

      {/* Submission Message */}
      {isSubmitted && (
        <div className="rounded-lg border border-green-100 bg-green-50 p-3">
          <div className="flex items-start gap-2">
            <CheckCircle2
              size={15}
              className="mt-0.5 shrink-0 text-green-600"
            />

            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-green-800">
                Document submitted
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      {!isSubmitted ? (
        <>
          <button
            type="button"
            onClick={onSubmit}
            disabled={isUploading || isClearing}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-3 text-[11px] font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isUploading ? "Processing Document..." : "Submit Document"}
            {!isUploading && <ArrowUpRight size={14} />}
          </button>

          <button
            type="button"
            onClick={onClear}
            disabled={isUploading || isClearing}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[11px] font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 size={13} />
            Remove File
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={onClear}
          disabled={isClearing}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-3 py-3 text-[11px] font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Trash2 size={14} />
          {isClearing ? "Clearing Document..." : "Clear Document"}
        </button>
      )}
    </div>
  );
};

export default SelectedDocument;
