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
    resources: [
      { type: "docs", label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn" },
      { type: "youtube", label: "Web Dev Simplified", url: "https://www.youtube.com/@WebDevSimplified" },
      { type: "roadmap", label: "roadmap.sh — Frontend", url: "https://roadmap.sh/frontend" },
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
    resources: [
      { type: "docs", label: "React Official Docs", url: "https://react.dev/learn" },
      { type: "youtube", label: "Jack Herrington", url: "https://www.youtube.com/@jherr" },
      { type: "roadmap", label: "roadmap.sh — React", url: "https://roadmap.sh/react" },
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
    resources: [
      { type: "docs", label: "Full Stack Open", url: "https://fullstackopen.com/en/" },
      { type: "youtube", label: "Traversy Media", url: "https://www.youtube.com/@TraversyMedia" },
      { type: "roadmap", label: "roadmap.sh — Full Stack", url: "https://roadmap.sh/full-stack" },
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
    resources: [
      { type: "docs", label: "Node.js Documentation", url: "https://nodejs.org/docs/latest/api/" },
      { type: "youtube", label: "Hussein Nasser", url: "https://www.youtube.com/@hnasr" },
      { type: "roadmap", label: "roadmap.sh — Backend", url: "https://roadmap.sh/backend" },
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
    resources: [
      { type: "docs", label: "Pandas User Guide", url: "https://pandas.pydata.org/docs/user_guide/index.html" },
      { type: "youtube", label: "Alex The Analyst", url: "https://www.youtube.com/@AlexTheAnalyst" },
      { type: "roadmap", label: "roadmap.sh — Data Analyst", url: "https://roadmap.sh/data-analyst" },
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
    resources: [
      { type: "docs", label: "Atlassian Product Guide", url: "https://www.atlassian.com/agile/product-management" },
      { type: "youtube", label: "Product School", url: "https://www.youtube.com/@ProductSchoolSanFrancisco" },
      { type: "roadmap", label: "roadmap.sh — Product Manager", url: "https://roadmap.sh/product-manager" },
    ],
  },
  {
    id: "devops-cloud-engineer",
    title: "DevOps & Cloud Engineer",
    summary:
      "CI/CD pipelines, container orchestration, infrastructure as code, and cloud observability.",
    skills: [
      { name: "Docker & Containers", priority: "core", keywords: ["docker", "container", "dockerfile", "compose"] },
      { name: "Kubernetes", priority: "core", keywords: ["kubernetes", "k8s", "helm", "pods"] },
      { name: "CI/CD Pipelines", priority: "core", keywords: ["github actions", "gitlab ci", "jenkins", "ci/cd"] },
      { name: "Cloud Platforms", priority: "core", keywords: ["aws", "gcp", "azure", "cloudflare", "terraform"] },
      { name: "Monitoring & Logging", priority: "supporting", keywords: ["prometheus", "grafana", "otel", "logging"] },
    ],
    resources: [
      { type: "docs", label: "Kubernetes Documentation", url: "https://kubernetes.io/docs/home/" },
      { type: "youtube", label: "TechWorld with Nana", url: "https://www.youtube.com/@TechWorldwithNana" },
      { type: "roadmap", label: "roadmap.sh — DevOps", url: "https://roadmap.sh/devops" },
    ],
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    summary:
      "Statistical modeling, exploratory data analysis, predictive machine learning, and experimentation.",
    skills: [
      { name: "Python & Scientific Stack", priority: "core", keywords: ["python", "pandas", "numpy", "scipy"] },
      { name: "Machine Learning", priority: "core", keywords: ["scikit-learn", "xgboost", "regression", "classification"] },
      { name: "Statistics & Probability", priority: "core", keywords: ["statistics", "probability", "hypothesis", "a/b test"] },
      { name: "SQL & Data Extraction", priority: "core", keywords: ["sql", "bigquery", "spark", "warehouse"] },
      { name: "Feature Engineering & Viz", priority: "supporting", keywords: ["matplotlib", "seaborn", "feature engineering"] },
    ],
    resources: [
      { type: "docs", label: "scikit-learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html" },
      { type: "youtube", label: "StatQuest with Josh Starmer", url: "https://www.youtube.com/@statquest" },
      { type: "roadmap", label: "roadmap.sh — Data Scientist", url: "https://roadmap.sh/ai-data-scientist" },
    ],
  },
  {
    id: "ml-ai-engineer",
    title: "ML / AI Engineer",
    summary:
      "Production LLM integration, model serving, embeddings, evaluation harnesses, and Python APIs.",
    skills: [
      { name: "Python & FastAPI", priority: "core", keywords: ["python", "fastapi", "pytorch", "tensorflow"] },
      { name: "LLM & RAG Systems", priority: "core", keywords: ["llm", "rag", "embeddings", "vector", "gemini", "openai"] },
      { name: "Prompt & Eval Engineering", priority: "core", keywords: ["evaluation", "zod", "structured output", "guardrails"] },
      { name: "MLOps & Deployment", priority: "supporting", keywords: ["docker", "onnx", "gpu", "inference", "ci/cd"] },
    ],
    resources: [
      { type: "docs", label: "Google Gemini API Docs", url: "https://ai.google.dev/gemini-api/docs" },
      { type: "youtube", label: "Andrej Karpathy", url: "https://www.youtube.com/@AndrejKarpathy" },
      { type: "roadmap", label: "roadmap.sh — AI Engineer", url: "https://roadmap.sh/ai-engineer" },
    ],
  },
  {
    id: "mobile-developer",
    title: "Mobile Developer (React Native)",
    summary:
      "Cross-platform iOS and Android apps with React Native, TypeScript, navigation, and native APIs.",
    skills: [
      { name: "React Native & Expo", priority: "core", keywords: ["react native", "expo", "ios", "android"] },
      { name: "TypeScript & React", priority: "core", keywords: ["typescript", "react", "hooks", "state"] },
      { name: "Navigation & Animations", priority: "core", keywords: ["react navigation", "reanimated", "gestures"] },
      { name: "Offline Storage & APIs", priority: "supporting", keywords: ["asyncstorage", "sqlite", "rest", "push notifications"] },
    ],
    resources: [
      { type: "docs", label: "React Native Docs", url: "https://reactnative.dev/docs/getting-started" },
      { type: "youtube", label: "William Candillon", url: "https://www.youtube.com/@wcandillon" },
      { type: "roadmap", label: "roadmap.sh — React Native", url: "https://roadmap.sh/react-native" },
    ],
  },
  {
    id: "qa-automation-engineer",
    title: "QA & Automation Engineer",
    summary:
      "End-to-end test automation, API contract testing, CI integration, and accessibility verification.",
    skills: [
      { name: "E2E Automation", priority: "core", keywords: ["playwright", "cypress", "selenium", "e2e"] },
      { name: "Unit & Integration Testing", priority: "core", keywords: ["vitest", "jest", "pytest", "supertest"] },
      { name: "API & Performance Testing", priority: "core", keywords: ["postman", "k6", "rest", "load testing"] },
      { name: "CI & Accessibility", priority: "supporting", keywords: ["github actions", "axe", "wcag", "regression"] },
    ],
    resources: [
      { type: "docs", label: "Playwright Documentation", url: "https://playwright.dev/docs/intro" },
      { type: "youtube", label: "Testing Library & Playwright (freeCodeCamp)", url: "https://www.youtube.com/@freecodecamp" },
      { type: "roadmap", label: "roadmap.sh — QA Engineer", url: "https://roadmap.sh/qa" },
    ],
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    summary:
      "Application security, OWASP mitigation, threat modeling, network monitoring, and incident response.",
    skills: [
      { name: "Web & App Security", priority: "core", keywords: ["owasp", "xss", "csrf", "sql injection", "cors"] },
      { name: "Auth & Cryptography", priority: "core", keywords: ["jwt", "oauth", "tls", "encryption", "argon2"] },
      { name: "Network & SIEM", priority: "core", keywords: ["wireshark", "nmap", "siem", "firewall", "zero trust"] },
      { name: "Incident Response & Compliance", priority: "supporting", keywords: ["incident", "soc", "iso 27001", "penetration"] },
    ],
    resources: [
      { type: "docs", label: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { type: "youtube", label: "NetworkChuck", url: "https://www.youtube.com/@NetworkChuck" },
      { type: "roadmap", label: "roadmap.sh — Cyber Security", url: "https://roadmap.sh/cyber-security" },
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
