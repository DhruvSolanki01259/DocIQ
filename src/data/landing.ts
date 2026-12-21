import {
  Upload,
  BrainCircuit,
  MessageSquareText,
  Quote,
  ShieldCheck,
  Search,
  Files,
} from "lucide-react";

export const demoUser = {
  id: "demo-user-001",
  name: "Demo User",
  email: "demo@dociq.ai",
};

export const currentUser = demoUser;

export const features = [
  {
    icon: Upload,
    title: "Document Processing",
    description:
      "Upload PDF documents and automatically extract their content for intelligent analysis.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Retrieval",
    description:
      "Find relevant information using semantic search and Retrieval-Augmented Generation.",
  },
  {
    icon: MessageSquareText,
    title: "Natural Language Chat",
    description:
      "Ask questions in plain language and receive answers based on your uploaded documents.",
  },
  {
    icon: Quote,
    title: "Source Citations",
    description:
      "Verify answers with supporting evidence, source references and page numbers.",
  },
  {
    icon: Search,
    title: "Requirement Extraction",
    description:
      "Identify important dates, eligibility criteria, financial requirements and key information.",
  },
  {
    icon: ShieldCheck,
    title: "Workspace Isolation",
    description:
      "Keep documents organized within workspaces and restrict access to authorized users.",
  },
];

export const workflowSteps = [
  {
    number: "01",
    icon: Files,
    title: "Upload Documents",
    description: "Create a workspace and upload your PDF documents.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI Processes Content",
    description:
      "DocIQ extracts, chunks and indexes document content for retrieval.",
  },
  {
    number: "03",
    icon: MessageSquareText,
    title: "Ask Questions",
    description:
      "Ask questions and receive AI-generated answers with supporting citations.",
  },
];
