import { Bot, UserRound, Sparkles, AlertCircle } from "lucide-react";

import type { ChatMessage } from "@/data/chat";
import SourceCitation from "./SourceCitation";

interface MessageBubbleProps {
  message: ChatMessage;
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="flex max-w-[88%] items-end gap-2 sm:max-w-[75%]">
          <div className="rounded-2xl rounded-br-md bg-blue-600 px-4 py-3 shadow-sm shadow-blue-600/10">
            <p className="whitespace-pre-wrap wrap-break-words text-xs leading-6 text-white sm:text-sm">
              {message.content}
            </p>
          </div>

          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
            <UserRound size={14} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 items-start gap-3">
      {/* Assistant Icon */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
        <Bot size={17} />
      </div>

      {/* Assistant Response */}
      <div className="min-w-0 flex-1 pt-0.5">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-800">DocIQ</span>

          <Sparkles size={12} className="text-blue-500" />

          <span className="text-[10px] text-slate-400">Assistant</span>
        </div>

        {message.insufficientEvidence ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertCircle size={15} />
              <span className="text-xs font-semibold">
                Insufficient evidence
              </span>
            </div>

            <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-slate-600">
              {message.content}
            </p>
          </div>
        ) : (
          <div className="text-[13px] leading-7 text-slate-700 sm:text-sm sm:leading-7">
            <p className="whitespace-pre-wrap wrap-break-words">
              {message.content}
            </p>
          </div>
        )}

        {message.sources && message.sources.length > 0 && (
          <SourceCitation sources={message.sources} />
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
