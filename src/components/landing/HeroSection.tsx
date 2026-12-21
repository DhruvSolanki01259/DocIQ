import Link from "next/link";
import { Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import ProductPreview from "./ProductPreview";

interface HeroSectionProps {
  user: { name: string } | null;
}

const HeroSection = ({ user }: HeroSectionProps) => {
  const href = user ? "/documents" : "/register";
  const label = user ? "Open Documents" : "Get Started";

  return (
    <section className="relative overflow-hidden bg-[#f8faff] pt-20">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-100/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5">
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-[11px] font-medium text-blue-700">
              AI-Powered Document Intelligence
            </span>
          </div>

          <h1 className="max-w-xl text-4xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-[54px]">
            Understand your documents.
            <span className="text-blue-600"> Find answers faster.</span>
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
            DocIQ transforms complex documents into searchable knowledge. Upload
            PDFs, ask questions in natural language and get reliable answers
            backed by source references.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={href}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              {label}
              <ArrowRight size={17} />
            </Link>

            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Explore How It Works
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-green-600" />
              Context-aware answers
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-green-600" />
              Source references
            </span>
          </div>
        </div>

        <ProductPreview />
      </div>
    </section>
  );
};

export default HeroSection;
