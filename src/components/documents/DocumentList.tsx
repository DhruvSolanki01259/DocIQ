import { FileText, Files } from "lucide-react";

import DocumentCard from "./DocumentCard";
import { DocumentItem } from "@/data/document";

interface DocumentsListProps {
  documents: DocumentItem[];
}

const DocumentsList = ({ documents }: DocumentsListProps) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Your Documents
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            View and manage your uploaded documents.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Files size={15} />
          <span>
            {documents.length}{" "}
            {documents.length === 1 ? "document" : "documents"}
          </span>
        </div>
      </div>

      {/* Document List */}
      {documents.length > 0 ? (
        <>
          {/* Desktop Column Headers */}
          <div className="hidden items-center gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3 sm:flex">
            <div className="w-10 shrink-0" />

            <span className="flex-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Document Name
            </span>

            <span className="w-28 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Status
            </span>

            <div className="w-9" />
          </div>

          <div>
            {documents.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>
        </>
      ) : (
        <div className="flex min-h-57.5 flex-col items-center justify-center px-5 py-12 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
            <FileText size={24} />
          </div>

          <h3 className="text-sm font-semibold text-slate-800">
            No documents uploaded yet
          </h3>

          <p className="mt-2 max-w-xs text-xs leading-5 text-slate-500">
            Your uploaded documents will appear here. Upload your first PDF to
            get started.
          </p>
        </div>
      )}
    </section>
  );
};

export default DocumentsList;
