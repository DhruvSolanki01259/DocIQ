import { CheckCircle2, LockKeyhole, ShieldCheck } from "lucide-react";

const benefits = [
  "Answers grounded in retrieved document content",
  "Page-level references for easier verification",
  "Clear responses when sufficient evidence is unavailable",
  "Organized document management through workspaces",
];

const AboutSection = () => {
  return (
    <section id="about" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Built for Better Decisions
          </span>

          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Stop searching through pages.
            <span className="text-blue-600"> Start finding answers.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-500">
            Large documents often contain critical information spread across
            dozens or hundreds of pages. DocIQ uses Retrieval-Augmented
            Generation to retrieve relevant information and generate answers
            grounded in your uploaded content.
          </p>

          <div className="mt-7 space-y-4">
            {benefits.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-green-600"
                />
                <p className="text-xs leading-5 text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-[#f8faff] p-7 sm:p-10">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
            <LockKeyhole size={23} />
          </div>

          <h3 className="text-xl font-semibold text-slate-900">
            Your documents. Your workspace.
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            DocIQ is designed around workspace-level document organization and
            access isolation, helping keep information separated between users.
          </p>

          <div className="mt-7 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-3">
              <ShieldCheck size={21} className="text-green-600" />

              <div>
                <p className="text-xs font-semibold text-slate-800">
                  Workspace-based access
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Designed for controlled document access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
