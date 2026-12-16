import mongoose, { type Document, Schema } from "mongoose";
import type { AuthProvider } from "./auth.types.js";

export interface UserDocument extends Document {
  name: string;
  email: string;
  passwordHash?: string;
  googleId?: string;
  providers: AuthProvider[];
  failedLoginAttempts: number;
  lockUntil?: Date;
  resetPasswordTokenHash?: string;
  resetPasswordExpiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: false,
    },
    googleId: {
      type: String,
      required: false,
      sparse: true,
    },
    providers: {
      type: [String],
      enum: ["email", "google"],
      default: [],
    },
    failedLoginAttempts: {
      type: Number,
      default: 0,
    },
    lockUntil: {
      type: Date,
      required: false,
    },
    resetPasswordTokenHash: {
      type: String,
      required: false,
    },
    resetPasswordExpiresAt: {
      type: Date,
      required: false,
    },
  },
  {
    timestamps: true,
  },
);

export const UserModel = mongoose.model<UserDocument>("User", userSchema);
