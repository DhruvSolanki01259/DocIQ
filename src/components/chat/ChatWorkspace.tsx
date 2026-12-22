"use client";

import { useState } from "react";
import { Plus, MessageSquareText } from "lucide-react";

import type { ChatMessage } from "@/data/chat";

import WelcomeScreen from "./WelcomeScreen";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

const ChatWorkspace = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const handleSendMessage = (content: string) => {
    const newMessage: ChatMessage = {
      id: `${Date.now()}`,
      role: "user",
      content,
    };

    setMessages((previous) => [...previous, newMessage]);

    // Send the message to your document-questioning API.
    // Add the assistant response when the backend returns it.
  };

  const handleNewChat = () => {
    setMessages([]);
  };

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden">
      {/* Chat Body */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col px-4 sm:px-7">
          {messages.length === 0 ? (
            <WelcomeScreen onQuestionClick={handleSendMessage} />
          ) : (
            <ChatMessages messages={messages} isLoading={false} />
          )}
        </div>
      </div>

      {/* Compact Chat Composer */}
      <div className="shrink-0 border-t border-slate-200/80 bg-white px-3 py-3 sm:px-6 sm:py-4">
        <ChatInput onSend={handleSendMessage} />

        <p className="mt-2 text-center text-[9px] text-slate-400">
          AI-generated answers may contain errors. Verify important information
          with the original document.
        </p>
      </div>
    </section>
  );
};

export default ChatWorkspace;