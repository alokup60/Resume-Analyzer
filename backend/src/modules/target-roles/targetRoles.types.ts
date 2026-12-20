export interface RoleSkillRequirement {
  name: string;
  priority: "core" | "supporting";
  keywords: readonly string[];
}

export interface TargetRoleCatalogItem {
  id: string;
  title: string;
  summary: string;
  skills: readonly RoleSkillRequirement[];
}
