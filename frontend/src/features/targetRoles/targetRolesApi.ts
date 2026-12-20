import { apiRequest } from "../../services/api/apiClient.ts";

export interface TargetRoleCatalogItem {
  id: string;
  title: string;
  summary: string;
}

export const targetRolesApi = {
  listRoles(query?: string) {
    const suffix = query?.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
    return apiRequest<{ roles: TargetRoleCatalogItem[] }>(`/target-roles${suffix}`, {
      method: "GET",
    });
  },
};
