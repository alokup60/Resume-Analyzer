import js from "@eslint/js";
import globals from "globals";
import eslintConfigPrettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";

export default [
  // Ignore generated files and dependencies
  {
    ignores: ["dist/**", "node_modules/**", "coverage/**"],
  },

  // JavaScript recommended rules
  js.configs.recommended,

  // TypeScript recommended rules
  ...tseslint.configs.recommended,

  // Node.js environment
  {
    files: ["**/*.{js,mjs,cjs,ts}"],
    languageOptions: {
      globals: globals.node,
    },
  },

  // Disable ESLint rules that conflict with Prettier
  eslintConfigPrettier,
];
