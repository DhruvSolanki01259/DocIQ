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
        <div className="flex max-w-[90%] items-start gap-2 sm:max-w-[80%]">
          <div className="rounded-2xl rounded-tr-sm bg-blue-600 px-4 py-3 text-xs leading-6 text-white sm:text-sm">
            {message.content}
          </div>

          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
            <UserRound size={16} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Bot size={19} />
      </div>

      <div className="min-w-0 flex-1 pt-1">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-900">
            DocIQ Assistant
          </span>

          <Sparkles size={12} className="text-blue-500" />
        </div>

        {message.insufficientEvidence ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertCircle size={15} />
              <span className="text-xs font-semibold">
                Insufficient evidence
              </span>
            </div>

            <p className="mt-2 text-xs leading-6 text-slate-600">
              {message.content}
            </p>
          </div>
        ) : (
          <p className="whitespace-pre-wrap text-xs leading-7 text-slate-600 sm:text-sm">
            {message.content}
          </p>
        )}

        {message.sources && <SourceCitation sources={message.sources} />}
      </div>
    </div>
  );
};

export default MessageBubble;
