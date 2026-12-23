import type { VectorStoreRetriever } from "@langchain/core/vectorstores";

import type { RetrieverConfig } from "../types/rag.types";
import { vectorStore } from "./vector.store";

export const vectorStoreRetriever = ({
  workspaceId,
  topK = 5,
}: RetrieverConfig): VectorStoreRetriever => {
  try {
    if (!workspaceId?.trim()) {
      throw new Error("Workspace ID is required.");
    }

    if (topK <= 0) {
      throw new Error("Top K must be greater than zero.");
    }

    const store = vectorStore.getStore(workspaceId);

    return store.asRetriever({
      k: topK,
      searchType: "similarity",
    });
  } catch (error) {
    console.error("[VECTOR STORE RETRIEVER ERROR]:", error);

    throw new Error(
      error instanceof Error
        ? error.message
        : "Failed to initialize vector store retriever.",
    );
  }
};
