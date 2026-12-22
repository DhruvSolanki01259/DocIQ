"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUp } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const ChatInput = ({ onSend, disabled = false }: ChatInputProps) => {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = input.trim();

    if (!message || disabled) return;

    onSend(message);
    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "44px";
      textareaRef.current.focus();
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(event.target.value);

    event.target.style.height = "44px";
    event.target.style.height = `${Math.min(event.target.scrollHeight, 112)}px`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-3xl items-end gap-2 rounded-xl border border-slate-200 bg-[#f8faff] p-1.5 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-50"
    >
      <textarea
        ref={textareaRef}
        value={input}
        onChange={handleChange}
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
        rows={1}
        placeholder="Message DocIQ..."
        aria-label="Message DocIQ"
        className="min-h-10 max-h-28 min-w-0 flex-1 resize-none bg-transparent px-3 py-2.5 text-xs leading-5 text-slate-800 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed sm:text-sm"
      />

      <button
        type="submit"
        disabled={!input.trim() || disabled}
        aria-label="Send message"
        className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
      >
        <ArrowUp size={17} />
      </button>
    </form>
  );
};

export default ChatInput;