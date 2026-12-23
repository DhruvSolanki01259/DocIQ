import { vectorStore } from "@/ai/rag_components/vector.store";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json();

    const workspaceId = String(body.workspaceId ?? "").trim();

    if (!workspaceId || workspaceId.length > 128) {
      return NextResponse.json(
        {
          success: false,
          message: "A valid workspace ID is required.",
        },
        { status: 400 },
      );
    }

    // Delete all vector data belonging to this workspace.
    const deleted = vectorStore.deleteStore(workspaceId);

    if (!deleted) {
      return NextResponse.json(
        {
          success: false,
          message: "No document was found in this workspace.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Document successfully cleared.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[DOCIQ CLEAR API ERROR]:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to clear the document.",
      },
      { status: 500 },
    );
  }
};
