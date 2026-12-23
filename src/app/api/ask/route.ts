import { NextRequest, NextResponse } from "next/server";

import { retrievalPipeline } from "@/ai/pipelines/retrieval.pipeline";
import { chatModel } from "@/ai/config/chat.model.config";
import { vectorStore } from "@/ai/rag_components/vector.store";
import { RESPONSE_FORMATTING_INSTRUCTIONS } from "@/ai/prompts/system.prompt";

const generateGeneralResponse = async (query: string) => {
  const response = await chatModel.invoke([
    {
      role: "system",
      content: `
        You are DocIQ, a helpful AI assistant.

        The user has not uploaded a document yet.

        Answer general questions using your existing knowledge.
        Be accurate, clear, and helpful.

        Do not claim that you have read or analyzed an uploaded document.
        If the user asks a question that requires a specific document,
        politely explain that they need to upload the document first.

        If you are uncertain about something, acknowledge it.

        ${RESPONSE_FORMATTING_INSTRUCTIONS}
      `,
    },
    {
      role: "user",
      content: query,
    },
  ]);

  return typeof response.content === "string"
    ? response.content
    : JSON.stringify(response.content);
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { query, workspaceId } = body;

    // Validate request
    if (typeof query !== "string" || !query.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid question.",
        },
        { status: 400 },
      );
    }

    if (
      typeof workspaceId !== "string" ||
      !workspaceId.trim() ||
      workspaceId.length > 128
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "A valid workspace ID is required.",
        },
        { status: 400 },
      );
    }

    // Check if the workspace has an document
    const hasDocument = vectorStore.hasWorkspace(workspaceId);

    // General AI response
    if (!hasDocument) {
      const answer = await generateGeneralResponse(query);

      return NextResponse.json({
        success: true,
        answer,
        sources: [],
        responseMode: "general",
        insufficientEvidence: false,
      });
    }

    // Document RAG response
    const result = await retrievalPipeline({
      query: query.trim(),
      workspaceId,
      topK: 5,
    });

    return NextResponse.json({
      success: result.success,
      answer: result.answer,
      sources: result.sources.map((source) => ({
        sourceId: source.sourceId,
        documentId: source.documentId,
        documentName: source.fileName,
        page: source.page,
        excerpt: source.excerpt,
      })),
      responseMode: "document",
      insufficientEvidence: result.statistics.totalRetrieved === 0,
    });
  } catch (error) {
    console.error("[ASK API ERROR]:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to process your question.",
      },
      { status: 500 },
    );
  }
}
