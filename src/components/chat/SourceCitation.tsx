import { FileText, ExternalLink, Quote } from "lucide-react";
import type { SourceReference } from "@/data/chat";

interface SourceCitationProps {
  sources: SourceReference[];
}

const SourceCitation = ({ sources }: SourceCitationProps) => {
  if (!sources.length) return null;

  return (
    <div className="mt-4 space-y-3">
      <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
        <Quote size={13} />
        Sources & References
      </p>

      <div className="grid gap-3">
        {sources.map((source, index) => (
          <div
            key={`${source.documentName}-${source.page}-${index}`}
            className="rounded-xl border border-blue-100 bg-blue-50/40 p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <FileText size={15} className="shrink-0 text-blue-600" />

                <span className="truncate text-[11px] font-semibold text-slate-700">
                  {source.documentName}
                </span>
              </div>

              <span className="shrink-0 rounded-md bg-white px-2 py-1 text-[10px] font-medium text-blue-700">
                Page {source.page}
              </span>
            </div>

            <p className="mt-3 text-xs leading-6 text-slate-600">
              `{source.excerpt}`
            </p>

            <button
              type="button"
              disabled
              title="PDF page navigation will be available after viewer integration"
              className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold text-blue-600 opacity-70"
            >
              View source page
              <ExternalLink size={11} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SourceCitation;
