import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";
import type { ResumeExtensionLabel } from "./resumes.types.js";

const MAX_EXTRACTED_CHARS = 60_000;

function normalizeExtractedText(raw: string): string {
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, MAX_EXTRACTED_CHARS);
}

/**
 * Extracts plain text from uploaded PDF or DOCX buffers for downstream AI evaluation.
 * Returns an empty string if the document has no selectable text or cannot be parsed.
 */
export async function extractResumeText(
  extension: ResumeExtensionLabel,
  contentBase64: string,
): Promise<string> {
  const buffer = Buffer.from(contentBase64, "base64");
  if (buffer.length === 0) return "";

  try {
    if (extension === "PDF") {
      const parser = new PDFParse({ data: buffer });
      try {
        const result = await parser.getText();
        return normalizeExtractedText(result.text ?? "");
      } finally {
        await parser.destroy();
      }
    }

    if (extension === "DOCX") {
      const result = await mammoth.extractRawText({ buffer });
      return normalizeExtractedText(result.value ?? "");
    }

    // Legacy binary .doc extraction is not supported yet; keep upload non-blocking.
    return "";
  } catch {
    return "";
  }
}
