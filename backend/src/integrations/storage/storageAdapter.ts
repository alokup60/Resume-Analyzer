import crypto from "node:crypto";
import path from "node:path";

export interface StoredObjectMetadata {
  storageKey: string;
}

/**
 * Storage provider abstraction isolating upload key generation and future object-store operations.
 */
export const storageAdapter = {
  buildObjectKey(userId: string, originalFileName: string): StoredObjectMetadata {
    const baseName = path.basename(originalFileName).replace(/[^a-zA-Z0-9._-]/g, "_");
    const uniquePrefix = crypto.randomUUID();
    return {
      storageKey: `resumes/${userId}/${uniquePrefix}-${baseName}`,
    };
  },
};
