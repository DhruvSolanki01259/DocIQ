import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { Document } from "@langchain/core/documents";

import type { SplitDocument } from "../types/rag.types";

const CHUNK_SIZE = 1000;
const CHUNK_OVERLAP = 200;

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: CHUNK_SIZE,
  chunkOverlap: CHUNK_OVERLAP,
  separators: ["\n\n", "\n", ". ", " ", ""],
});

export const pdfChunker = async (
  documents: Document[],
): Promise<SplitDocument> => {
  try {
    if (!Array.isArray(documents) || documents.length === 0) {
      throw new Error("No documents provided for splitting.");
    }

    const validDocuments = documents.filter(
      (document) => document.pageContent?.trim().length > 0,
    );

    if (!validDocuments.length) {
      throw new Error("No readable content found in the documents.");
    }

    // Create Chunks
    const chunks = await splitter.splitDocuments(validDocuments);
    const validChunks = chunks.filter(
      (chunk) => chunk.pageContent.trim().length > 0,
    );

    if (!validChunks.length) {
      throw new Error("Failed to generate valid document chunks.");
    }

    const chunkSizes = validChunks.map((chunk) => chunk.pageContent.length);
    const totalCharacters = chunkSizes.reduce((total, size) => total + size, 0);

    return {
      chunks: validChunks,

      statistics: {
        totalChunks: validChunks.length,
        totalCharacters,
        averageChunkSize: Math.round(totalCharacters / validChunks.length),
        largestChunkSize: Math.max(...chunkSizes),
        smallestChunkSize: Math.min(...chunkSizes),
      },
    };
  } catch (error) {
    console.error("[DOCUMENT SPLITTER ERROR]:", error);

    throw new Error(
      error instanceof Error
        ? error.message
        : "An unexpected error occurred while splitting the document.",
    );
  }
};
