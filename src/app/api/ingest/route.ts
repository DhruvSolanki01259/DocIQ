import { ingestionPipeline } from "@/ai/pipelines/ingestion.pipeline";

import { NextRequest, NextResponse } from "next/server";

import fs from "node:fs/promises";
import crypto from "node:crypto";
import path from "node:path";
import os from "node:os";

const MAX_FILE_SIZE = 20 * 1024 * 1024;

// Validate PDF
const isValidPdf = (buffer: Buffer): boolean => {
  return buffer.subarray(0, 5).toString("ascii") === "%PDF-";
};

// Sanitize filename.
const getSafeFileName = (fileName: string): string => {
  return fileName.replace(/^.*[\\/]/, "").trim() || "document.pdf";
};

export const POST = async (request: NextRequest) => {
  let tempDirectory = "";

  try {
    const formData = await request.formData();
    const uploadedFiles = formData.getAll("file");

    // Validate exactly one uploaded PDF
    if (uploadedFiles.length !== 1 || !(uploadedFiles[0] instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please upload exactly one PDF document.",
        },
        { status: 400 },
      );
    }

    const file = uploadedFiles[0];

    // Validate filename
    const fileName = getSafeFileName(file.name);
    if (!fileName.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json(
        {
          success: false,
          message: "Only PDF files are allowed.",
        },
        { status: 415 },
      );
    }

    // Validate filesize
    if (file.size === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "The uploaded PDF is empty.",
        },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "PDF file size must not exceed 20 MB.",
        },
        { status: 413 },
      );
    }

    // Get workspace ID
    const workspaceId = String(formData.get("workspaceId") ?? "").trim();
    if (!workspaceId || workspaceId.length > 128) {
      return NextResponse.json(
        {
          success: false,
          message: "A valid workspace ID is required.",
        },
        { status: 400 },
      );
    }

    // Create temporary storage
    tempDirectory = await fs.mkdtemp(path.join(os.tmpdir(), "dociq-upload-"));

    // Validate PDF
    const tempFileName = `${crypto.randomUUID()}.pdf`;
    const tempFilePath = path.join(tempDirectory, tempFileName);

    const buffer = Buffer.from(await file.arrayBuffer());

    if (!isValidPdf(buffer)) {
      return NextResponse.json(
        {
          success: false,
          message: "The uploaded file is not a valid PDF.",
        },
        { status: 415 },
      );
    }

    // Store PDF temporarily
    await fs.writeFile(tempFilePath, buffer, {
      flag: "wx",
      mode: 0o600,
    });

    // Ingestion pipeline
    const documentId = crypto.randomUUID();
    const result = await ingestionPipeline({
      filePath: tempFilePath,
      fileName,
      workspaceId,
      documentId,
    });

    // Ingestion result
    return NextResponse.json(
      {
        success: true,
        message: "Document successfully uploaded and processed.",
        document: {
          documentId: result.documentId,
          workspaceId: result.workspaceId,
          fileName: result.fileName,
          statistics: result.statistics,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[DOCIQ INGEST API ERROR]:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to process the uploaded document.",
        error: {
          name: error instanceof Error ? error.name : "UnknownError",
          message:
            error instanceof Error
              ? error.message
              : "An unexpected error occurred.",
        },
      },
      { status: 500 },
    );
  } finally {
    if (tempDirectory) {
      try {
        await fs.rm(tempDirectory, {
          recursive: true,
          force: true,
        });

        console.log("[DOCIQ TEMP CLEANUP]: Temporary files removed.");
      } catch (error) {
        console.error("[DOCIQ TEMP CLEANUP ERROR]:", error);
      }
    }
  }
};
