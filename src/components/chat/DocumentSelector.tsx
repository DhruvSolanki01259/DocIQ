"use client";

import { FileText, ChevronDown } from "lucide-react";
import type { DocumentItem } from "@/data/document";

interface DocumentSelectorProps {
  documents: DocumentItem[];
  selectedDocumentId: string;
  onSelect: (id: string) => void;
}

const DocumentSelector = ({
  documents,
  selectedDocumentId,
  onSelect,
}: DocumentSelectorProps) => {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
        <FileText size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <label
          htmlFor="document-select"
          className="mb-1 block text-[10px] font-medium uppercase tracking-wider text-slate-400"
        >
          Selected document
        </label>

        <select
          id="document-select"
          value={selectedDocumentId}
          onChange={(event) => onSelect(event.target.value)}
          className="w-full cursor-pointer appearance-none bg-transparent pr-5 text-xs font-semibold text-slate-800 outline-none sm:text-sm"
        >
          {documents.map((document) => (
            <option key={document.id} value={document.id}>
              {document.name}
            </option>
          ))}
        </select>
      </div>

      <ChevronDown size={17} className="shrink-0 text-slate-400" />
    </div>
  );
};

export default DocumentSelector;
