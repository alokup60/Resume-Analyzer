import type { TargetRoleCatalogItem } from "./targetRoles.types.js";

const TARGET_ROLES_CATALOG: readonly TargetRoleCatalogItem[] = [
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    summary:
      "Modern web UI engineering with React, TypeScript, accessibility, and automated testing.",
    skills: [
      {
        name: "JavaScript",
        priority: "core",
        keywords: ["javascript", "es6", "es2022", "ecmascript"],
      },
      {
        name: "HTML & CSS",
        priority: "core",
        keywords: ["html", "css", "tailwind", "scss", "sass"],
      },
      { name: "React", priority: "core", keywords: ["react", "jsx", "hooks", "next.js"] },
      { name: "TypeScript", priority: "core", keywords: ["typescript", "ts", "strict types"] },
      {
        name: "Responsive Design",
        priority: "supporting",
        keywords: ["responsive", "flexbox", "css grid", "mobile"],
      },
      {
        name: "Accessibility",
        priority: "core",
        keywords: ["accessibility", "a11y", "wcag", "aria"],
      },
      {
        name: "Automated Testing",
        priority: "core",
        keywords: ["vitest", "jest", "playwright", "cypress", "testing"],
      },
      {
        name: "State Management",
        priority: "supporting",
        keywords: ["redux", "zustand", "context api", "react query"],
      },
      {
        name: "API Integration",
        priority: "supporting",
        keywords: ["rest", "graphql", "fetch", "axios", "api"],
      },
      {
        name: "Performance Profiling",
        priority: "supporting",
        keywords: ["lighthouse", "core web vitals", "profiling", "memoization"],
      },
    ],
  },
  {
    id: "react-developer",
    title: "React Developer",
    summary:
      "Component architecture, hooks, state management, TypeScript, and React testing patterns.",
    skills: [
      {
        name: "React",
        priority: "core",
        keywords: ["react", "hooks", "jsx", "react 18", "react 19"],
      },
      { name: "TypeScript", priority: "core", keywords: ["typescript", "tsx", "generics"] },
      { name: "JavaScript", priority: "core", keywords: ["javascript", "async/await", "promises"] },
      {
        name: "State Management",
        priority: "core",
        keywords: ["redux", "redux toolkit", "zustand", "tanstack"],
      },
      {
        name: "Automated Testing",
        priority: "core",
        keywords: ["vitest", "react testing library", "jest", "playwright"],
      },
      {
        name: "Accessibility",
        priority: "supporting",
        keywords: ["accessibility", "aria", "wcag", "keyboard"],
      },
      {
        name: "API Integration",
        priority: "supporting",
        keywords: ["fetch", "rest", "api", "swr"],
      },
    ],
  },
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    summary:
      "End-to-end product delivery across React/TypeScript frontends, Node/Express APIs, and databases.",
    skills: [
      { name: "TypeScript", priority: "core", keywords: ["typescript", "ts"] },
      { name: "React", priority: "core", keywords: ["react", "next.js", "frontend"] },
      {
        name: "Node.js & Express",
        priority: "core",
        keywords: ["node", "node.js", "express", "fastify"],
      },
      {
        name: "Databases & Modeling",
        priority: "core",
        keywords: ["mongodb", "mongoose", "postgres", "sql", "prisma"],
      },
      {
        name: "Authentication & Security",
        priority: "core",
        keywords: ["jwt", "oauth", "auth", "cors", "argon2"],
      },
      {
        name: "Automated Testing",
        priority: "supporting",
        keywords: ["vitest", "jest", "supertest", "playwright"],
      },
      {
        name: "CI/CD & Deployment",
        priority: "supporting",
        keywords: ["docker", "ci/cd", "github actions", "vercel"],
      },
    ],
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    summary:
      "API design, database modeling, authentication, validation, and reliability engineering.",
    skills: [
      {
        name: "Node.js & TypeScript",
        priority: "core",
        keywords: ["node", "node.js", "typescript", "express"],
      },
      {
        name: "Database Design",
        priority: "core",
        keywords: ["mongodb", "postgresql", "sql", "redis", "indexing"],
      },
      {
        name: "API Design & Validation",
        priority: "core",
        keywords: ["rest", "graphql", "zod", "openapi", "swagger"],
      },
      {
        name: "Authentication & Security",
        priority: "core",
        keywords: ["jwt", "oauth", "rbac", "argon2", "bcrypt"],
      },
      {
        name: "Automated Testing",
        priority: "core",
        keywords: ["vitest", "jest", "supertest", "integration test"],
      },
      {
        name: "Observability & Caching",
        priority: "supporting",
        keywords: ["logging", "redis", "metrics", "rate limit"],
      },
    ],
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    summary:
      "SQL querying, Python/spreadsheet modeling, dashboard storytelling, and metric analysis.",
    skills: [
      {
        name: "SQL",
        priority: "core",
        keywords: ["sql", "postgresql", "bigquery", "cte", "window functions"],
      },
      {
        name: "Python / Pandas",
        priority: "core",
        keywords: ["python", "pandas", "numpy", "jupyter"],
      },
      {
        name: "Data Visualization",
        priority: "core",
        keywords: ["tableau", "power bi", "looker", "matplotlib"],
      },
      {
        name: "Spreadsheets & Modeling",
        priority: "core",
        keywords: ["excel", "google sheets", "pivot"],
      },
      {
        name: "Statistics & A/B Testing",
        priority: "supporting",
        keywords: ["statistics", "a/b test", "regression", "hypothesis"],
      },
    ],
  },
  {
    id: "product-manager",
    title: "Product Manager",
    summary:
      "Product discovery, roadmap prioritization, user analytics, and cross-functional delivery.",
    skills: [
      {
        name: "Product Strategy & Roadmaps",
        priority: "core",
        keywords: ["roadmap", "strategy", "vision", "okrs"],
      },
      {
        name: "User Research & Discovery",
        priority: "core",
        keywords: ["user research", "interviews", "usability", "discovery"],
      },
      {
        name: "Metrics & Experimentation",
        priority: "core",
        keywords: ["kpis", "analytics", "funnel", "a/b", "retention"],
      },
      {
        name: "PRDs & Cross-Functional Execution",
        priority: "core",
        keywords: ["prd", "agile", "scrum", "stakeholder", "backlog"],
      },
    ],
  },
];

export const targetRolesService = {
  listRoles(query?: string): TargetRoleCatalogItem[] {
    const normalized = query?.trim().toLowerCase() ?? "";
    if (!normalized) {
      return [...TARGET_ROLES_CATALOG];
    }
    return TARGET_ROLES_CATALOG.filter(
      (role) =>
        role.title.toLowerCase().includes(normalized) ||
        role.summary.toLowerCase().includes(normalized),
    );
  },

  findRoleByTitle(title: string): TargetRoleCatalogItem | undefined {
    const normalized = title.trim().toLowerCase();
    return TARGET_ROLES_CATALOG.find(
      (role) => role.title.toLowerCase() === normalized || role.id === normalized,
    );
  },
};
