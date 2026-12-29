export interface RoleSkillRequirement {
  name: string;
  priority: "core" | "supporting";
  keywords: readonly string[];
}

export interface RoleResourceLink {
  type: "docs" | "youtube" | "roadmap";
  label: string;
  url: string;
}

export interface TargetRoleCatalogItem {
  id: string;
  title: string;
  summary: string;
  skills: readonly RoleSkillRequirement[];
  resources?: readonly RoleResourceLink[];
}
