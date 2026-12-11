import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: [ "**/*.{js,mjs,cjs}" ],
    plugins: { js },
    extends: [ "js/recommended" ],
    languageOptions: { globals: globals.node },
    rules: {
      "array-bracket-spacing": [ "error",
"always" ],
      "array-element-newline": [ "error",
"always" ],
      "arrow-parens": [ "error",
"always" ],
      "arrow-spacing": [ "error",
{ before: false, after: false } ],
    },
  },
]);
