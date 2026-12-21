export type DocumentStatus = "Ready" | "Processing" | "Failed";

export interface DocumentItem {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
  status: DocumentStatus;
}

export const demoDocuments: DocumentItem[] = [
  {
    id: "doc-001",
    name: "Project_Requirements.pdf",
    size: 2457600,
    uploadedAt: "2026-12-18T10:30:00",
    status: "Ready",
  },
  {
    id: "doc-002",
    name: "Technical_Specifications.pdf",
    size: 1843200,
    uploadedAt: "2026-12-17T14:20:00",
    status: "Ready",
  },
  {
    id: "doc-003",
    name: "Financial_Statement.pdf",
    size: 3276800,
    uploadedAt: "2026-12-15T09:45:00",
    status: "Processing",
  },
];
