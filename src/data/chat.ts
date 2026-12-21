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
  "What is the submission deadline?",
  "What are the minimum eligibility requirements?",
  "Which certificates must be submitted?",
  "What prior project experience is required?",
];

export const demoResponses: Record<
  string,
  {
    content: string;
    sources: SourceReference[];
  }
> = {
  deadline: {
    content:
      "According to the uploaded document, the submission deadline is 15 January 2027. Please verify the date against the original document before taking action.",
    sources: [
      {
        documentName: "Project_Requirements.pdf",
        page: 4,
        excerpt:
          "The completed application must be submitted on or before 15 January 2027.",
      },
    ],
  },

  eligibility: {
    content:
      "The document specifies eligibility conditions related to prior experience, financial capacity and supporting documentation.",
    sources: [
      {
        documentName: "Project_Requirements.pdf",
        page: 8,
        excerpt:
          "Applicants must satisfy the prescribed experience and financial qualification criteria.",
      },
      {
        documentName: "Project_Requirements.pdf",
        page: 9,
        excerpt:
          "Supporting financial statements and relevant certificates must be provided.",
      },
    ],
  },

  certificates: {
    content:
      "The document refers to supporting certificates and financial records. The exact certificate list should be verified against the relevant section.",
    sources: [
      {
        documentName: "Project_Requirements.pdf",
        page: 9,
        excerpt:
          "Applicants are required to submit supporting certificates and relevant financial records.",
      },
    ],
  },

  experience: {
    content:
      "The document requires applicants to demonstrate relevant previous project experience. Refer to the experience requirements section for the detailed criteria.",
    sources: [
      {
        documentName: "Project_Requirements.pdf",
        page: 8,
        excerpt:
          "Relevant experience in previously completed projects must be demonstrated.",
      },
    ],
  },
};
