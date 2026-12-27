import type { AuthProvider } from "../auth/auth.types.js";

export interface UserProfileDTO {
  id: string;
  name: string;
  email: string;
  providers: AuthProvider[];
  createdAt: string;
}
