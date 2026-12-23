import { vectorStoreRetriever } from "../rag_components/vector.store.retriever";
import { chatModel } from "../config/chat.model.config";

import type {
  RetrievalPipelineInput,
  RetrievalPipelineResult,
  RetrievalSource,
} from "../types/rag.types";
import { SYSTEM_PROMPT } from "../prompts/system.prompt";

export const retrievalPipeline = async ({
  query,
  workspaceId,
  topK = 5,
}: RetrievalPipelineInput): Promise<RetrievalPipelineResult> => {
  try {
    // Validate inputs
    if (!query?.trim()) {
      throw new Error("User query cannot be empty.");
    }
    if (!workspaceId?.trim()) {
      throw new Error("Workspace ID is required.");
    }

    // Initialize workspace retriever
    const retriever = vectorStoreRetriever({
      workspaceId,
      topK,
    });

    // Retrieve relevant document chunks
    const retrievedDocuments = await retriever.invoke(query);
    if (!retrievedDocuments.length) {
      return {
        success: true,
        query,
        answer:
          "I couldn't find sufficient information in your uploaded documents to answer this question.",
        sources: [],
        statistics: {
          totalRetrieved: 0,
        },
      };
    }

    // Prepare context from retrieved chunks.
    const sourceMap = new Map<string, RetrievalSource>();

    const documentsWithSources = retrievedDocuments.map((document) => {
      const documentId = document.metadata.documentId || "";
      const fileName =
        document.metadata.fileName ||
        document.metadata.source ||
        "Unknown document";
      const page = Number(document.metadata.page) || 0;

      const sourceKey = `${documentId}-${fileName}-${page}`;

      if (!sourceMap.has(sourceKey)) {
        sourceMap.set(sourceKey, {
          sourceId: `S${sourceMap.size + 1}`,
          documentId,
          fileName,
          page,
          excerpt: document.pageContent.slice(0, 350),
        });
      }

      const source = sourceMap.get(sourceKey)!;

      return {
        document,
        sourceId: source.sourceId,
      };
    });

    const sources = Array.from(sourceMap.values());
    const context = documentsWithSources
      .map(({ document, sourceId }) => {
        return `
      [${sourceId}]
      Document: ${
        document.metadata.fileName ||
        document.metadata.source ||
        "Unknown document"
      }
      Page: ${document.metadata.page ?? "Unknown"}

      Content:
      ${document.pageContent}
    `;
      })
      .join("\n\n--------------------\n\n");

    // LLM Output
    const prompt = SYSTEM_PROMPT(context, query);
    const response = await chatModel.invoke(prompt);

    const answer =
      typeof response.content === "string"
        ? response.content
        : JSON.stringify(response.content);

    return {
      success: true,
      query,
      answer,
      sources,
      statistics: {
        totalRetrieved: retrievedDocuments.length,
      },
    };
  } catch (error) {
    console.error("[RETRIEVAL PIPELINE ERROR]:", error);

    throw new Error(
      error instanceof Error ? error.message : "Document retrieval failed.",
    );
  }
};
