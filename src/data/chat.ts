export interface SourceReference {
  documentName: string;
  page: number;
  excerpt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: SourceReference[];
  insufficientEvidence?: boolean;
}

export const suggestedQuestions = [
  {
    title: "Find key dates",
    question: "What are the important dates and deadlines?",
    description: "Discover important dates in your document.",
    icon: "calendar",
  },
  {
    title: "Understand requirements",
    question: "What are the main requirements?",
    description: "Get a breakdown of important requirements.",
    icon: "list",
  },
  {
    title: "Check eligibility",
    question: "What are the eligibility criteria?",
    description: "Understand the conditions and qualifications.",
    icon: "shield",
  },
  {
    title: "Summarize the document",
    question: "Can you summarize this document?",
    description: "Get a concise overview of the content.",
    icon: "file",
  },
];