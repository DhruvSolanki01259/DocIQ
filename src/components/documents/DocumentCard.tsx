import { DocumentItem } from "@/data/document";
import {
  FileText,
  MoreVertical,
  CheckCircle2,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

interface DocumentCardProps {
  document: DocumentItem;
}

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const DocumentCard = ({ document }: DocumentCardProps) => {
  const statusStyles = {
    Ready: "bg-green-50 text-green-700",
    Processing: "bg-blue-50 text-blue-700",
    Failed: "bg-red-50 text-red-700",
  };

  return (
    <div className="group flex items-center gap-3 border-b border-slate-100 px-4 py-4 transition hover:bg-slate-50 sm:px-5">
      {/* File Icon */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
        <FileText size={21} />
      </div>

      {/* Document Information */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-xs font-semibold text-slate-800 sm:text-sm">
          {document.name}
        </h3>

        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-slate-500 sm:text-xs">
          <span>{formatFileSize(document.size)}</span>
          <span>•</span>
          <span>{formatDate(document.uploadedAt)}</span>
        </div>
      </div>

      {/* Status */}
      <div className="hidden sm:block">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium ${statusStyles[document.status]}`}
        >
          {document.status === "Ready" && <CheckCircle2 size={12} />}

          {document.status === "Processing" && (
            <LoaderCircle size={12} className="animate-spin" />
          )}

          {document.status === "Failed" && <AlertCircle size={12} />}

          {document.status}
        </span>
      </div>

      {/* Actions - Placeholder */}
      <button
        type="button"
        disabled
        title="Document actions will be available later"
        className="rounded-lg p-2 text-slate-400 opacity-60"
      >
        <MoreVertical size={17} />
      </button>
    </div>
  );
};

export default DocumentCard;
