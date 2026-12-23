import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { Document } from "@langchain/core/documents";

import { embeddingGenerator } from "../config/embedding.config";

import type {
  VectorStoreOperationResult,
  VectorStoreStatistics,
} from "../types/rag.types";

class VectorStoreManager {
  // Stores separate vector stores for each workspace.
  private stores = new Map<string, MemoryVectorStore>();

  // Track the number of chunks in each workspace.
  private statistics = new Map<string, VectorStoreStatistics>();

  // Create a vector store OR
  // add documents to an existing one.
  async create(
    workspaceId: string,
    documents: Document[],
  ): Promise<VectorStoreOperationResult> {
    try {
      if (!workspaceId?.trim()) {
        throw new Error("Workspace ID is required.");
      }

      if (!documents?.length) {
        throw new Error("No documents provided for vector storage.");
      }

      const validDocuments = documents.filter(
        (doc) => doc.pageContent?.trim().length > 0,
      );

      if (!validDocuments.length) {
        throw new Error("No valid document chunks found.");
      }

      // Add workspace ID to document metadata.
      const scopedDocuments = validDocuments.map(
        (doc) =>
          new Document({
            pageContent: doc.pageContent,
            metadata: {
              ...doc.metadata,
              workspaceId,
            },
          }),
      );

      let store = this.stores.get(workspaceId);

      const operation = store ? "updated" : "created";

      // Create a new vector store if one doesn't exist.
      if (!store) {
        store = new MemoryVectorStore(embeddingGenerator);
        this.stores.set(workspaceId, store);
      }

      // Generate embeddings and store document chunks.
      await store.addDocuments(scopedDocuments);

      // Update workspace statistics.
      const previousStats = this.statistics.get(workspaceId);

      const totalChunks =
        (previousStats?.totalChunks || 0) + scopedDocuments.length;

      const timestamp = new Date().toISOString();

      this.statistics.set(workspaceId, {
        workspaceId,
        totalChunks,
        createdAt: previousStats?.createdAt || timestamp,
        updatedAt: timestamp,
      });

      return {
        workspaceId,
        operation,
        statistics: {
          chunksAdded: scopedDocuments.length,
          totalChunks,
        },
        timestamp,
      };
    } catch (error) {
      console.error("[VECTOR STORE ERROR]:", error);

      throw new Error(
        error instanceof Error
          ? error.message
          : "Failed to store document embeddings.",
      );
    }
  }

  // Get an existing workspace vector store.
  getStore(workspaceId: string): MemoryVectorStore {
    const store = this.stores.get(workspaceId);

    if (!store) {
      throw new Error(`No vector store found for workspace: ${workspaceId}`);
    }

    return store;
  }

  // Add more documents to an existing workspace.
  async addDocuments(
    workspaceId: string,
    documents: Document[],
  ): Promise<VectorStoreOperationResult> {
    if (!this.stores.has(workspaceId)) {
      throw new Error("Vector store does not exist.");
    }

    return this.create(workspaceId, documents);
  }

  // Get workspace vector store statistics.
  getStatistics(workspaceId: string): VectorStoreStatistics {
    const stats = this.statistics.get(workspaceId);

    if (!stats) {
      throw new Error("Vector store statistics not found.");
    }

    return stats;
  }

  // Delete an entire workspace vector store.
  deleteStore(workspaceId: string): boolean {
    this.statistics.delete(workspaceId);

    return this.stores.delete(workspaceId);
  }

  // Check Workspace
  hasWorkspace(workspaceId: string): boolean {
    return this.stores.has(workspaceId);
  }
}

export const vectorStore = new VectorStoreManager();
