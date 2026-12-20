import { ResumeModel, type ResumeDocument } from "./resumes.model.js";
import type { ResumeExtensionLabel, ResumeFileType } from "./resumes.types.js";

export const resumesRepository = {
  findByUserId(userId: string): Promise<ResumeDocument[]> {
    return ResumeModel.find({ userId }).sort({ createdAt: -1 }).exec();
  },

  findByIdForUser(id: string, userId: string): Promise<ResumeDocument | null> {
    return ResumeModel.findOne({ _id: id, userId }).exec();
  },

  create(data: {
    userId: string;
    fileName: string;
    extensionLabel: ResumeExtensionLabel;
    fileType: ResumeFileType;
    sizeBytes: number;
    storageKey: string;
    extractedText: string;
  }): Promise<ResumeDocument> {
    return ResumeModel.create(data);
  },

  async deleteByIdForUser(id: string, userId: string): Promise<boolean> {
    const deleted = await ResumeModel.findOneAndDelete({ _id: id, userId }).exec();
    return deleted !== null;
  },
};
