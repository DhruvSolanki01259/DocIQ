import { Document } from "@langchain/core/documents";

import type {
  IngestionPipelineInput,
  IngestionPipelineResult,
} from "../types/rag.types";

import { pdfReader } from "../rag_components/pdf.reader";
import { pdfChunker } from "../rag_components/pdf.chunker";
import { vectorStore } from "../rag_components/vector.store";

export const ingestionPipeline = async ({
  filePath,
  fileName,
  workspaceId,
  documentId,
}: IngestionPipelineInput): Promise<IngestionPipelineResult> => {
  try {
    // Validate inputs
    if (!filePath?.trim()) {
      throw new Error("Temporary document path is required.");
    }

    if (!fileName?.trim()) {
      throw new Error("Document file name is required.");
    }

    if (!workspaceId?.trim()) {
      throw new Error("Workspace ID is required.");
    }

    if (!documentId?.trim()) {
      throw new Error("Document ID is required.");
    }

    // Load PDF
    const loadedDocument = await pdfReader(filePath, fileName);

    // Split docs into chunks
    const splitDocument = await pdfChunker(loadedDocument.documents);

    if (!splitDocument.chunks.length) {
      throw new Error("No document chunks were generated.");
    }

    // Add document information
    const documentChunks = splitDocument.chunks.map(
      (chunk) =>
        new Document({
          pageContent: chunk.pageContent,
          metadata: {
            ...chunk.metadata,
            workspaceId,
            documentId,
            fileName,
            source: fileName,
            fileType: "application/pdf",
          },
        }),
    );

    // Generate embeddings and embed chunks
    const vectorStoreResult = await vectorStore.create(
      workspaceId,
      documentChunks,
    );

    // Ingestion result
    return {
      success: true,
      workspaceId,
      documentId,
      fileName,
      statistics: {
        totalPages: loadedDocument.statistics.totalPages,
        extractedPages: loadedDocument.statistics.extractedPages,
        totalChunks: splitDocument.statistics.totalChunks,
        totalCharacters: loadedDocument.statistics.totalCharacters,
      },
      vectorStore: vectorStoreResult,
      message: "Document successfully ingested.",
    };
  } catch (error) {
    console.error("[INGESTION PIPELINE ERROR]:", error);

    throw new Error(
      error instanceof Error ? error.message : "Document ingestion failed.",
    );
  }
};
