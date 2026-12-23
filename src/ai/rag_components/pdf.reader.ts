import { Document } from "@langchain/core/documents";
import { extractText } from "unpdf";
import fs from "node:fs/promises";
import path from "node:path";

import type { LoadedDocument } from "../types/rag.types";

export const pdfReader = async (
  filePath: string,
  sourceName?: string,
): Promise<LoadedDocument> => {
  try {
    if (!filePath?.trim()) {
      throw new Error("A valid file path is required.");
    }

    if (path.extname(filePath).toLowerCase() !== ".pdf") {
      throw new Error("Only PDF documents are supported.");
    }

    const fileBuffer = await fs.readFile(filePath);

    if (!fileBuffer.length) {
      throw new Error("The PDF file is empty.");
    }

    // Validate PDF signature
    if (fileBuffer.subarray(0, 5).toString() !== "%PDF-") {
      throw new Error("Invalid PDF file.");
    }

    const result = await extractText(new Uint8Array(fileBuffer));

    if (!result.text?.length) {
      throw new Error("Unable to extract text from the PDF.");
    }

    const totalPages = result.totalPages;
    const fileName = path.basename(filePath);
    const source = sourceName?.trim() || fileName;

    const documents = result.text
      .map((pageText, index) => ({
        pageText: pageText.trim(),
        pageNumber: index + 1,
      }))
      .filter(({ pageText }) => pageText.length > 0)
      .map(({ pageText, pageNumber }) => {
        return new Document({
          pageContent: pageText,
          metadata: {
            source,
            fileName,
            fileType: "application/pdf",
            page: pageNumber,
            totalPages,
          },
        });
      });

    if (!documents.length) {
      throw new Error("No readable text was found in the PDF.");
    }

    const totalCharacters = documents.reduce(
      (total, document) => total + document.pageContent.length,
      0,
    );

    return {
      documents,

      metadata: {
        source,
        fileName,
        fileType: "application/pdf",
        totalPages,
      },

      statistics: {
        totalPages,
        extractedPages: documents.length,
        emptyPages: totalPages - documents.length,
        totalCharacters,
      },
    };
  } catch (error) {
    console.error("[DOCUMENT LOADER ERROR]:", error);

    throw new Error(
      error instanceof Error
        ? error.message
        : "An unexpected error occurred while loading the PDF.",
    );
  }
};
