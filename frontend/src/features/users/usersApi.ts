import { apiRequest } from "../../services/api/apiClient.ts";

export interface UserProfileDTO {
  id: string;
  name: string;
  email: string;
  providers: ("email" | "google")[];
  createdAt: string;
}

export const usersApi = {
  getMe() {
    return apiRequest<{ user: UserProfileDTO }>("/users/me", { method: "GET" });
  },

  updateProfile(name: string) {
    return apiRequest<{ user: UserProfileDTO }>("/users/me", {
      method: "PATCH",
      body: JSON.stringify({ name }),
    });
  },

  changePassword(currentPassword: string, newPassword: string) {
    return apiRequest<{ message: string }>("/users/me/password", {
      method: "PATCH",
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },

  deleteAccount() {
    return apiRequest<{ message: string }>("/users/me", { method: "DELETE" });
  },
};
