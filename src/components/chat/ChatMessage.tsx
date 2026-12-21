import type { ChatMessage } from "@/data/chat";
import MessageBubble from "./MessageBubble";

interface ChatMessagesProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

const ChatMessages = ({ messages, isLoading }: ChatMessagesProps) => {
  return (
    <div className="space-y-8 py-6">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}

      {isLoading && (
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <span className="text-sm">✦</span>
          </div>

          <div className="pt-2">
            <p className="text-xs font-semibold text-slate-800">
              DocIQ Assistant
            </p>

            <div className="mt-3 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500" />
              <span className="ml-2 text-[10px] text-slate-400">
                Analyzing document...
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatMessages;
