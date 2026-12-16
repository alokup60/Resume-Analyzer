import { UserModel, type UserDocument } from "./auth.model.js";
import type { AuthProvider } from "./auth.types.js";

export const authRepository = {
  findByEmail(email: string): Promise<UserDocument | null> {
    return UserModel.findOne({ email: email.toLowerCase() }).exec();
  },

  findById(id: string): Promise<UserDocument | null> {
    return UserModel.findById(id).exec();
  },

  findByResetTokenHash(tokenHash: string): Promise<UserDocument | null> {
    return UserModel.findOne({
      resetPasswordTokenHash: tokenHash,
      resetPasswordExpiresAt: { $gt: new Date() },
    }).exec();
  },

  createUser(data: {
    name: string;
    email: string;
    passwordHash?: string;
    googleId?: string;
    providers: AuthProvider[];
  }): Promise<UserDocument> {
    return UserModel.create(data);
  },

  saveUser(user: UserDocument): Promise<UserDocument> {
    return user.save();
  },
};
