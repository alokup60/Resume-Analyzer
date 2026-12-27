import { apiRequest } from "../../services/api/apiClient.ts";

export interface ResumeDTO {
  id: string;
  fileName: string;
  extensionLabel: "PDF" | "DOC" | "DOCX";
  fileType: "PDF" | "DOC";
  sizeBytes: number;
  sizeLabel: string;
  status: "completed" | "failed";
  createdAt: string;
}

export async function readFileAsBase64(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export const resumesApi = {
  listResumes() {
    return apiRequest<{ resumes: ResumeDTO[] }>("/resumes", { method: "GET" });
  },

  createResume(input: {
    fileName: string;
    sizeBytes: number;
    contentBase64?: string;
    extractedText?: string;
  }) {
    return apiRequest<{ resume: ResumeDTO }>("/resumes", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  deleteResume(id: string) {
    return apiRequest<{ message: string }>(`/resumes/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },

  getDownloadUrl(id: string) {
    return apiRequest<{ url: string; fileName: string; expiresInSeconds: number }>(
      `/resumes/${encodeURIComponent(id)}/download`,
      { method: "GET" },
    );
  },
};
