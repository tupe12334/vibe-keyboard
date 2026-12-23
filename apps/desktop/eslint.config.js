import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";
import agent from "eslint-config-agent/recommended-incremental";

export default tseslint.config(
  ...agent,
  { ignores: ["dist/", "src-tauri/", "src/bindings.ts"] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,js}"],
    languageOptions: { globals: globals.browser },
    plugins: { "react-hooks-v7": reactHooks },
    rules: {
      "react-hooks-v7/rules-of-hooks": "error",
      "react-hooks-v7/exhaustive-deps": "error",
    },
  },
);
