import { FileText, ExternalLink, Quote } from "lucide-react";

import type { SourceReference } from "@/data/chat";

interface SourceCitationProps {
  sources: SourceReference[];
}

const SourceCitation = ({ sources }: SourceCitationProps) => {
  if (!sources.length) return null;

  return (
    <section className="mt-5">
      <div className="mb-3 flex items-center gap-2">
        <Quote size={13} className="text-blue-600" />

        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Sources
        </span>

        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] text-slate-500">
          {sources.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {sources.map((source, index) => (
          <article
            key={`${source.documentName}-${source.page}-${index}`}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-200"
          >
            <div className="flex min-w-0 items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-500">
                  <FileText size={14} />
                </div>

                <span
                  title={source.documentName}
                  className="truncate text-[10px] font-semibold text-slate-700"
                >
                  {source.documentName}
                </span>
              </div>

              <span className="shrink-0 rounded-md bg-blue-50 px-2 py-1 text-[9px] font-medium text-blue-700">
                Page {source.page}
              </span>
            </div>

            <p className="mt-3 line-clamp-3 text-[11px] leading-5 text-slate-500">
              `{source.excerpt}`
            </p>

            <button
              type="button"
              disabled
              title="Source navigation will be available after PDF viewer integration"
              className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-medium text-blue-600 opacity-60"
            >
              View reference
              <ExternalLink size={11} />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default SourceCitation;
