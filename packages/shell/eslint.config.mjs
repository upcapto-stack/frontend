import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      // CommonJS entrypoints / Next config (require is intentional)
      "next.config.js",
      "next.config.*.js",
      "server.js",
    ],
  },
  {
    name: "shell-pragmatic-ts",
    files: ["**/*.{ts,tsx}"],
    rules: {
      // Large legacy surface: keep visibility while CI can pass on real errors (entities, require, etc.).
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
];

export default eslintConfig;
