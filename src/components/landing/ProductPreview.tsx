import {
  FileText,
  Sparkles,
  CheckCircle2,
  Quote,
  Search,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const ProductPreview = () => {
  return (
    <div className="relative mx-auto w-full max-w-132.5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-blue-100/50 sm:p-6">
        {/* Document Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <FileText size={19} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-900">
                Project Overview.pdf
              </p>
              <p className="text-[10px] text-slate-400">Document processed</p>
            </div>
          </div>

          <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-medium text-green-700">
            Ready
          </span>
        </div>

        {/* Chat */}
        <div className="space-y-5 py-5">
          <div className="flex justify-end">
            <div className="max-w-[85%] rounded-xl rounded-br-sm bg-blue-600 px-4 py-3 text-xs leading-5 text-white">
              What are the key eligibility requirements?
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <Sparkles size={16} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="mb-2 text-xs font-semibold text-slate-900">
                DocIQ Assistant
              </p>

              <p className="text-xs leading-6 text-slate-600">
                Based on the uploaded document, the key requirements include:
              </p>

              <ul className="mt-2 space-y-2 text-xs text-slate-600">
                {[
                  "Minimum qualifying experience.",
                  "Required financial documentation.",
                  "Supporting certificates.",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2
                      size={14}
                      className="shrink-0 text-green-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Citation */}
              <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50/60 p-3">
                <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-blue-700">
                  <Quote size={12} />
                  Source Reference
                </div>
                <p className="text-[10px] leading-5 text-slate-600">
                  Project Overview.pdf · Page 12
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search Input Preview */}
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3">
          <Search size={15} className="text-slate-400" />
          <span className="text-[11px] text-slate-400">
            Ask anything about your documents...
          </span>
          <div className="ml-auto rounded-md bg-blue-600 p-1.5 text-white">
            <ArrowRight size={13} />
          </div>
        </div>
      </div>

      {/* Floating Card */}
      <div className="absolute -bottom-5 -right-3 hidden rounded-xl border border-slate-200 bg-white p-3 shadow-lg sm:block">
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} className="text-green-600" />
          <div>
            <p className="text-[10px] font-semibold text-slate-800">
              Evidence-based answers
            </p>
            <p className="text-[9px] text-slate-400">With source references</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPreview;
