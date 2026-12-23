import type { Document } from "@langchain/core/documents";

// DOCUMENT LOADER
export interface DocumentMetadata {
  source: string;
  fileName: string;
  fileType: "application/pdf";
  totalPages: number;
}

export interface LoadedDocument {
  documents: Document[];
  metadata: DocumentMetadata;
  statistics: {
    totalPages: number;
    extractedPages: number;
    emptyPages: number;
    totalCharacters: number;
  };
}

// DOCUMENT SPLITTER
export interface SplitDocument {
  chunks: Document[];
  statistics: {
    totalChunks: number;
    totalCharacters: number;
    averageChunkSize: number;
    largestChunkSize: number;
    smallestChunkSize: number;
  };
}

// VECTOR STORE
export interface VectorStoreOperationResult {
  workspaceId: string;
  operation: "created" | "updated";
  statistics: {
    chunksAdded: number;
    totalChunks: number;
  };
  timestamp: string;
}

export interface VectorStoreStatistics {
  workspaceId: string;
  totalChunks: number;
  createdAt: string;
  updatedAt: string;
}

// RETRIEVER
export interface RetrieverConfig {
  workspaceId: string;
  topK?: number;
}

// INGESTION PIPELINE
export interface IngestionPipelineInput {
  filePath: string;
  fileName: string;
  workspaceId: string;
  documentId: string;
}

export interface IngestionPipelineResult {
  success: boolean;
  workspaceId: string;
  documentId: string;
  fileName: string;
  statistics: {
    totalPages: number;
    extractedPages: number;
    totalChunks: number;
    totalCharacters: number;
  };
  vectorStore: VectorStoreOperationResult;
  message: string;
}

// RETRIEVAL PIPELINE
export interface RetrievalPipelineInput {
  query: string;
  workspaceId: string;
  topK?: number;
}

export interface RetrievalSource {
  sourceId: string;
  documentId: string;
  fileName: string;
  page: number;
  excerpt: string;
}

export interface RetrievalPipelineResult {
  success: boolean;
  query: string;
  answer: string;
  sources: RetrievalSource[];
  statistics: {
    totalRetrieved: number;
  };
}
