import { ChatGroq } from "@langchain/groq";

const apiKey = process.env.GROQ_API_KEY;
const model = process.env.GROQ_CHAT_MODEL;

if (!apiKey) {
  throw new Error("[CHAT MODEL CONFIG ERROR]: GROQ_API_KEY is not configured.");
}

if (!model) {
  throw new Error(
    "[CHAT MODEL CONFIG ERROR]: GROQ_CHAT_MODEL is not configured.",
  );
}

export const chatModel = new ChatGroq({
  apiKey,
  model,
  temperature: 0.2,
  maxRetries: 2,
  maxTokens: 2048,
});
