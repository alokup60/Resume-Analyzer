import mongoose, { Schema, type Document, type Types } from "mongoose";

export interface RefreshSessionDocument extends Document {
  userId: Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
  revokedAt?: Date;
  createdAt: Date;
}

const refreshSessionSchema = new Schema<RefreshSessionDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    tokenHash: { type: String, required: true, unique: true, index: true },
    expiresAt: { type: Date, required: true },
    revokedAt: { type: Date, required: false },
  },
  { timestamps: true },
);

// Automatically remove expired refresh session documents.
refreshSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RefreshSessionModel = mongoose.model<RefreshSessionDocument>(
  "RefreshSession",
  refreshSessionSchema,
);
