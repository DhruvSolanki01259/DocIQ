export interface SourceReference {
  sourceId: string;
  documentId: string;
  documentName: string;
  page: number;
  excerpt?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  sources?: SourceReference[];
  insufficientEvidence?: boolean;
  responseMode?: "document" | "general";
}

export interface AskRequest {
  query: string;
  workspaceId: string;
}

export interface AskResponse {
  success: boolean;
  answer: string;
  sources: SourceReference[];
  responseMode: "document" | "general";
  insufficientEvidence: boolean;
  message?: string;
}

export const suggestedQuestions = [
  {
    title: "Summarize this document",
    description: "Get a clear overview of its main content.",
    question: "Can you provide a concise summary of this document?",
    icon: "file",
  },
  {
    title: "Find key information",
    description: "Identify the most important details.",
    question:
      "What are the most important points and details I should know from this document?",
    icon: "search",
  },
  {
    title: "Explain something",
    description: "Understand complex information in simple terms.",
    question:
      "Explain the main concepts and important information in this document in simple terms.",
    icon: "lightbulb",
  },
  {
    title: "Identify important dates",
    description: "Find deadlines, dates and time-related details.",
    question:
      "Identify all important dates, deadlines, and time-related information mentioned in this document.",
    icon: "calendar",
  },
  {
    title: "Compare information",
    description: "Understand differences between related details.",
    question:
      "Identify any important comparisons, differences, or relationships discussed in this document.",
    icon: "scale",
  },
  {
    title: "Find missing information",
    description: "Check what is unclear or not explicitly stated.",
    question:
      "What important information is missing, unclear, or not explicitly explained in this document?",
    icon: "scan",
  },
];
