import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
    rules: {
      "array-bracket-spacing": ["off", "always"],
      "array-element-newline": ["error", "never"],
      "arrow-parens": ["error", "always"],
      "arrow-spacing": ["error", { before: false, after: false }],
      "block-spacing": ["error", "never"],
    },
  },
]);
