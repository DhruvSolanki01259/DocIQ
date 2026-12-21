"use client";

import { Sparkles, ArrowUpRight } from "lucide-react";
import { suggestedQuestions } from "@/data/chat";

interface WelcomeScreenProps {
  onQuestionClick: (question: string) => void;
  documentName: string;
}

const WelcomeScreen = ({
  onQuestionClick,
  documentName,
}: WelcomeScreenProps) => {
  return (
    <div className="flex min-h-95 flex-col items-center justify-center px-4 py-10 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <Sparkles size={27} />
      </div>

      <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
        How can I help you?
      </h2>

      <p className="mt-2 max-w-md text-xs leading-6 text-slate-500 sm:text-sm">
        Ask questions about{" "}
        <span className="font-medium text-slate-700">{documentName}</span>. I`ll
        find relevant information and provide answers with source references.
      </p>

      <div className="mt-9 w-full max-w-2xl">
        <p className="mb-3 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Suggested questions
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => onQuestionClick(question)}
              className="group flex min-h-16 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition hover:border-blue-300 hover:bg-blue-50/50"
            >
              <span className="text-xs leading-5 text-slate-600 transition group-hover:text-blue-700">
                {question}
              </span>

              <ArrowUpRight
                size={15}
                className="shrink-0 text-slate-400 transition group-hover:text-blue-600"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
