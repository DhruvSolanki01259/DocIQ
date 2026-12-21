"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Paperclip } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const ChatInput = ({ onSend, disabled = false }: ChatInputProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = input.trim();

    if (!message || disabled) return;

    onSend(message);
    setInput("");
  };

  return (
    <div className="border-t border-slate-200 bg-white p-4 sm:p-5">
      <form onSubmit={handleSubmit} className="mx-auto max-w-4xl">
        <div className="rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-50">
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            disabled={disabled}
            rows={2}
            placeholder="Ask a question about your document..."
            className="max-h-36 min-h-16 w-full resize-y bg-transparent px-4 py-3 text-xs leading-6 text-slate-800 outline-none placeholder:text-slate-400 sm:text-sm"
          />

          <div className="flex items-center justify-between px-3 pb-3">
            <div className="flex items-center gap-2 text-[10px] text-slate-400">
              <Paperclip size={14} />
              <span>Answers based on selected document</span>
            </div>

            <button
              type="submit"
              disabled={!input.trim() || disabled}
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <p className="mt-2 text-center text-[10px] text-slate-400">
          AI-generated answers may contain errors. Verify important information
          using source references.
        </p>
      </form>
    </div>
  );
};

export default ChatInput;
