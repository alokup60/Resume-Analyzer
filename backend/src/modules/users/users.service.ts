import argon2 from "argon2";
import { storageAdapter } from "../../integrations/storage/storageAdapter.js";
import { AppError } from "../../shared/errors/AppError.js";
import type { UserDocument } from "../auth/auth.model.js";
import { usersRepository } from "./users.repository.js";
import type { UserProfileDTO } from "./users.types.js";

function toUserProfileDTO(user: UserDocument): UserProfileDTO {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    providers: user.providers,
    createdAt: user.createdAt.toISOString(),
  };
}

export const usersService = {
  async getProfile(userId: string): Promise<UserProfileDTO> {
    const user = await usersRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found.", 404);
    }
    return toUserProfileDTO(user);
  },

  async updateProfile(userId: string, name: string): Promise<UserProfileDTO> {
    const user = await usersRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found.", 404);
    }
    user.name = name.trim();
    await usersRepository.save(user);
    return toUserProfileDTO(user);
  },

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    const user = await usersRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found.", 404);
    }
    if (!user.passwordHash) {
      throw new AppError(
        "Password login is not enabled for this account. Use Google Sign-In or Forgot Password.",
        400,
      );
    }

    const matches = await argon2.verify(user.passwordHash, currentPassword);
    if (!matches) {
      throw new AppError("Current password is incorrect.", 401);
    }

    user.passwordHash = await argon2.hash(newPassword, { type: argon2.argon2id });
    await usersRepository.save(user);
  },

  async deleteAccount(userId: string): Promise<void> {
    const user = await usersRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found.", 404);
    }

    const resumes = await usersRepository.findResumesByUserId(userId);
    for (const resume of resumes) {
      await storageAdapter.deleteResumeObject(resume.storageKey);
    }

    await usersRepository.deleteUserResources(userId);
  },
};
