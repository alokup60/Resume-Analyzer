/**
 * ADDITIVE FRAGMENT ONLY.
 * Merge this block into the existing frontend/eslint.config.js export array.
 * Preserve the Vite-generated React, Hooks, Refresh, and TypeScript configs.
 */

import brandColorPlugin from "./eslint-rules/no-unsafe-brand-colors.mjs";

const brandColorConfig = {
  files: ["src/**/*.{ts,tsx,js,jsx}"],
  plugins: {
    "resume-analyzer": brandColorPlugin,
  },
  rules: {
    "resume-analyzer/no-unsafe-brand-colors": "error",
  },
};

// Add `brandColorConfig` as a final entry in the existing flat config array.
export default brandColorConfig;
