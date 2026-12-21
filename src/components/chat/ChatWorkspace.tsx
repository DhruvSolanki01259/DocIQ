"use client";

import { useState, useCallback } from "react";
import { MessageSquarePlus, FileSearch, ArrowUpRight } from "lucide-react";

import { demoDocuments } from "@/data/document";

import { demoResponses, type ChatMessage } from "@/data/chat";
import DocumentSelector from "./DocumentSelector";
import WelcomeScreen from "./WelcomeScreen";
import ChatMessages from "./ChatMessage";
import ChatInput from "./ChatInput";

const availableDocuments = demoDocuments.filter(
  (document) => document.status === "Ready",
);

function getDemoResponse(question: string) {
  const query = question.toLowerCase();

  if (query.includes("deadline") || query.includes("date")) {
    return demoResponses.deadline;
  }

  if (
    query.includes("eligibility") ||
    query.includes("turnover") ||
    query.includes("financial")
  ) {
    return demoResponses.eligibility;
  }

  if (query.includes("certificate") || query.includes("document")) {
    return demoResponses.certificates;
  }

  if (query.includes("experience") || query.includes("previous project")) {
    return demoResponses.experience;
  }

  return null;
}

const ChatWorkspace = () => {
  const [selectedDocumentId, setSelectedDocumentId] = useState(
    availableDocuments[0]?.id ?? "",
  );

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const selectedDocument = availableDocuments.find(
    (document) => document.id === selectedDocumentId,
  );

  const handleDocumentChange = (id: string) => {
    setSelectedDocumentId(id);
    setMessages([]);
  };

  const handleNewChat = () => {
    setMessages([]);
  };

  const handleSendMessage = useCallback(
    (question: string) => {
      if (!selectedDocument || isLoading) return;

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: question,
      };

      setMessages((previous) => [...previous, userMessage]);
      setIsLoading(true);

      // Temporary frontend-only AI response simulation.
      setTimeout(() => {
        const response = getDemoResponse(question);

        const assistantMessage: ChatMessage = response
          ? {
              id: crypto.randomUUID(),
              role: "assistant",
              content: response.content,
              sources: response.sources.map((source) => ({
                ...source,
                documentName: selectedDocument.name,
              })),
            }
          : {
              id: crypto.randomUUID(),
              role: "assistant",
              content:
                "I couldn't find sufficient supporting evidence for this question in the selected document. Try rephrasing your question or asking about another section of the document.",
              insufficientEvidence: true,
            };

        setMessages((previous) => [...previous, assistantMessage]);

        setIsLoading(false);
      }, 1400);
    },
    [selectedDocument, isLoading],
  );

  if (availableDocuments.length === 0) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <FileSearch size={26} />
        </div>

        <h2 className="mt-5 text-lg font-bold text-slate-900">
          No documents available
        </h2>

        <p className="mt-2 max-w-sm text-xs leading-6 text-slate-500">
          Upload and process a PDF document before starting a conversation.
        </p>

        <a
          href="/documents"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Go to Documents
          <ArrowUpRight size={15} />
        </a>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Chat Header */}
      <div className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Document Chat
            </h1>

            <p className="mt-1 text-xs text-slate-500">
              Ask questions and discover information from your documents.
            </p>
          </div>

          <button
            type="button"
            onClick={handleNewChat}
            disabled={messages.length === 0 || isLoading}
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto"
          >
            <MessageSquarePlus size={15} />
            New Chat
          </button>
        </div>
      </div>

      {/* Document Selector */}
      <div className="border-b border-slate-100 bg-[#f8faff] px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <DocumentSelector
            documents={availableDocuments}
            selectedDocumentId={selectedDocumentId}
            onSelect={handleDocumentChange}
          />
        </div>
      </div>

      {/* Conversation */}
      <div className="min-h-87.5 flex-1 overflow-y-auto bg-[#f8faff] px-4 sm:px-6">
        <div className="mx-auto max-w-4xl">
          {messages.length === 0 ? (
            <WelcomeScreen
              documentName={selectedDocument?.name ?? ""}
              onQuestionClick={handleSendMessage}
            />
          ) : (
            <ChatMessages messages={messages} isLoading={isLoading} />
          )}
        </div>
      </div>

      {/* Chat Input */}
      <ChatInput onSend={handleSendMessage} disabled={isLoading} />
    </div>
  );
};

export default ChatWorkspace;
