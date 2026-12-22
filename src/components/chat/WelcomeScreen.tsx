"use client";

import {
  Sparkles,
  ArrowUpRight,
  CalendarDays,
  ListChecks,
  ShieldCheck,
  FileText,
} from "lucide-react";

import { suggestedQuestions } from "@/data/chat";

interface WelcomeScreenProps {
  onQuestionClick: (question: string) => void;
}

const iconMap = {
  calendar: CalendarDays,
  list: ListChecks,
  shield: ShieldCheck,
  file: FileText,
};

const WelcomeScreen = ({ onQuestionClick }: WelcomeScreenProps) => {
  return (
    <div className="flex flex-1 flex-col justify-center py-10 sm:py-14">
      <div className="mx-auto w-full max-w-2xl">
        {/* Intro */}
        <div className="mb-8 text-center sm:mb-10">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/15">
            <Sparkles size={23} />
          </div>

          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-600">
            Welcome to DocIQ
          </p>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Make sense of your documents.
          </h1>

          <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-slate-500 sm:text-sm">
            Ask questions, explore important details, and get clear answers
            backed by information from your document.
          </p>
        </div>

        {/* Suggestions */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Try asking
            </p>

            <span className="text-[10px] text-slate-400">
              Suggested prompts
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {suggestedQuestions.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => onQuestionClick(item.question)}
                  className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-left transition hover:border-blue-200 hover:bg-blue-50/40 sm:p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition group-hover:bg-blue-100 group-hover:text-blue-600">
                    <Icon size={17} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-700 transition group-hover:text-blue-700">
                      {item.title}
                    </p>

                    <p className="mt-1 text-[10px] leading-4 text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-slate-400 transition group-hover:text-blue-600"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-[10px] text-slate-400">
          Start with a suggested prompt or type your own question below.
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;