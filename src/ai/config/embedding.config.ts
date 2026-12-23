import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

const apiKey = process.env.GEMINI_EMBEDDING_API_KEY;

if (!apiKey) {
  throw new Error(
    "[EMBEDDING CONFIG ERROR]: GEMINI_EMBEDDING_API_KEY is not configured.",
  );
}

export const embeddingGenerator = new GoogleGenerativeAIEmbeddings({
  apiKey,
  model: process.env.GEMINI_EMBEDDING_MODEL || "gemini-embedding-001",
  maxRetries: 3,
  maxConcurrency: 2,
  stripNewLines: true,
});
