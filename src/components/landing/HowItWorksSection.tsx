import { workflowSteps } from "@/data/landing";

const HowItWorksSection = () => {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-[#f8faff] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Simple Workflow
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            From documents to answers in three steps
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-500">
            A straightforward workflow designed to make document analysis
            easier.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {workflowSteps.map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-sm">
                  <Icon size={25} />
                </div>

                <span className="text-[10px] font-bold tracking-widest text-blue-600">
                  STEP {step.number}
                </span>

                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  {step.title}
                </h3>

                <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-slate-500">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
