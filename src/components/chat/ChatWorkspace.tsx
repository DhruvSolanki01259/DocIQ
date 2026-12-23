"use client";

import { useCallback, useState } from "react";
import { Plus } from "lucide-react";

import type { ChatMessage, AskResponse } from "@/data/chat";

import { getWorkspaceId } from "@/lib/workspace/workspace";
import {
  getChatMessages,
  saveChatMessages,
  clearAllChatMessages,
} from "@/lib/chat/chat-storage";

import WelcomeScreen from "./WelcomeScreen";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

// Initialize workspace and chat history before the first render.
const initializeChat = () => {
  if (typeof window === "undefined") {
    return {
      workspaceId: "",
      messages: [] as ChatMessage[],
    };
  }

  const navigationEntries = performance.getEntriesByType("navigation");

  const navigationType =
    navigationEntries.length > 0
      ? (navigationEntries[0] as PerformanceNavigationTiming).type
      : "navigate";

  // Delete chat history when the page is reloaded.
  if (navigationType === "reload") {
    clearAllChatMessages();
  }

  const workspaceId = getWorkspaceId();
  const messages = getChatMessages(workspaceId);

  return {
    workspaceId,
    messages,
  };
};

const ChatWorkspace = () => {
  const [initialChat] = useState(initializeChat);

  const [messages, setMessages] = useState<ChatMessage[]>(initialChat.messages);

  const [workspaceId] = useState(initialChat.workspaceId);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Update messages and persist them.
  const updateMessages = useCallback(
    (updatedMessages: ChatMessage[]) => {
      setMessages(updatedMessages);

      if (workspaceId) {
        try {
          saveChatMessages(workspaceId, updatedMessages);
          setError("");
        } catch {
          setError("Chat history could not be saved in this browser.");
        }
      }
    },
    [workspaceId],
  );

  // Send user message to the backend.
  const handleSendMessage = async (content: string) => {
    if (!workspaceId || isLoading || !content.trim()) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    const updatedMessages = [...messages, userMessage];

    updateMessages(updatedMessages);
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: content.trim(),
          workspaceId,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to generate an answer.");
      }

      const data = result as AskResponse;

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.answer,
        createdAt: new Date().toISOString(),
        sources: data.sources || [],
        responseMode: data.responseMode,
        insufficientEvidence: data.insufficientEvidence,
      };

      updateMessages([...updatedMessages, assistantMessage]);
    } catch (error) {
      console.error("[CHAT ERROR]:", error);

      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        createdAt: new Date().toISOString(),
        responseMode: "general",
      };

      updateMessages([...updatedMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Start a new conversation.
  const handleNewChat = () => {
    if (isLoading) return;

    updateMessages([]);
    setError("");
  };

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      {/* Floating New Chat Button */}
      <div className="pointer-events-none absolute right-4 top-4 z-20 sm:right-7 sm:top-5">
        <button
          type="button"
          onClick={handleNewChat}
          disabled={isLoading || messages.length === 0}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2 text-xs font-medium text-slate-600 shadow-sm backdrop-blur-md transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200/80 disabled:hover:bg-white"
        >
          <Plus size={15} />
          <span>New Chat</span>
        </button>
      </div>

      {/* Chat Body */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col">
          {messages.length === 0 ? (
            <WelcomeScreen onQuestionClick={handleSendMessage} />
          ) : (
            <ChatMessages messages={messages} isLoading={isLoading} />
          )}
        </div>
      </div>

      {/* Chat Composer */}
      <div className="shrink-0 border-t border-slate-200/80 bg-white px-3 py-3 sm:px-6 sm:py-4">
        <ChatInput onSend={handleSendMessage} disabled={isLoading} />

        <p className="mt-2 text-center text-[9px] text-slate-400">
          AI-generated answers may contain errors. Verify important information
          with the original document.
        </p>

        {error && (
          <p className="mt-2 text-center text-xs text-red-500">{error}</p>
        )}
      </div>
    </section>
  );
};

export default ChatWorkspace;
