import { AnalysisModel } from "../analyses/analyses.model.js";
import { UserModel, type UserDocument } from "../auth/auth.model.js";
import { ResumeModel, type ResumeDocument } from "../resumes/resumes.model.js";
import { RoadmapModel } from "../roadmaps/roadmaps.model.js";

export const usersRepository = {
  findById(userId: string): Promise<UserDocument | null> {
    return UserModel.findById(userId).exec();
  },

  save(user: UserDocument): Promise<UserDocument> {
    return user.save();
  },

  findResumesByUserId(userId: string): Promise<ResumeDocument[]> {
    return ResumeModel.find({ userId }).exec();
  },

  async deleteUserResources(userId: string): Promise<void> {
    await Promise.all([
      ResumeModel.deleteMany({ userId }).exec(),
      AnalysisModel.deleteMany({ userId }).exec(),
      RoadmapModel.deleteMany({ userId }).exec(),
      UserModel.findByIdAndDelete(userId).exec(),
    ]);
  },
};
