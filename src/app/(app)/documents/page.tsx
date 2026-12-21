"use client";

import { useCallback, useState } from "react";
import UploadDocument from "@/components/documents/UploadDocument";

import { demoDocuments, type DocumentItem } from "@/data/document";
import DocumentsList from "@/components/documents/DocumentList";

const Documents = () => {
  const [documents, setDocuments] = useState<DocumentItem[]>(demoDocuments);

  // Add newly uploaded document to the list.
  const handleUploadComplete = useCallback((file: File) => {
    const newDocument: DocumentItem = {
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      uploadedAt: new Date().toISOString(),
      status: "Processing",
    };

    setDocuments((previous) => [newDocument, ...previous]);
  }, []);

  return (
    <div className="min-h-full bg-[#f8faff] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <UploadDocument onUploadComplete={handleUploadComplete} />
        <DocumentsList documents={documents} />
      </div>
    </div>
  );
};

export default Documents;
