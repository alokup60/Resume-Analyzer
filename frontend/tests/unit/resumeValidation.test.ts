import { describe, expect, it } from "vitest";
import {
  MAX_RESUME_SIZE_BYTES,
  validateResumeFile,
} from "../../src/features/resumes/resumeValidation.ts";

describe("validateResumeFile", () => {
  it("accepts valid PDF and DOCX resume files and formats sizes", () => {
    const pdf = new File(["%PDF-1.4"], "Alex_Resume.pdf", { type: "application/pdf" });
    const pdfResult = validateResumeFile(pdf);
    expect(pdfResult.valid).toBe(true);
    if (pdfResult.valid) {
      expect(pdfResult.resume.extensionLabel).toBe("PDF");
      expect(pdfResult.resume.fileType).toBe("PDF");
      expect(pdfResult.resume.sizeLabel).toBe("1 KB");
    }

    const docx = new File(["word-bytes"], "CV_2026.DOCX", {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
    const docxResult = validateResumeFile(docx);
    expect(docxResult.valid).toBe(true);
    if (docxResult.valid) {
      expect(docxResult.resume.extensionLabel).toBe("DOCX");
      expect(docxResult.resume.fileType).toBe("DOC");
    }
  });

  it("rejects unsupported extensions, empty files, MIME mismatches, and files over 10 MB", () => {
    const exe = new File(["binary"], "malware.exe", { type: "application/octet-stream" });
    expect(validateResumeFile(exe)).toEqual({
      valid: false,
      error: "Unsupported file format. Please upload a PDF, DOC, or DOCX resume.",
    });

    const badMime = new File(["text"], "fake.pdf", { type: "text/plain" });
    expect(validateResumeFile(badMime)).toEqual({
      valid: false,
      error: "The selected file type does not match a supported PDF or Word resume.",
    });

    const empty = new File([], "empty.pdf", { type: "application/pdf" });
    expect(validateResumeFile(empty)).toEqual({
      valid: false,
      error: "The selected file is empty. Please choose a valid resume document.",
    });

    const oversized = {
      name: "huge.pdf",
      type: "application/pdf",
      size: MAX_RESUME_SIZE_BYTES + 1,
    } as File;
    expect(validateResumeFile(oversized)).toEqual({
      valid: false,
      error: "File exceeds the 10 MB limit. Please upload a smaller PDF or Word document.",
    });
  });
});
