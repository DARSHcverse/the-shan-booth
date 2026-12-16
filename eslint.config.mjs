import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

export default [
  { ignores: [".next/**", "node_modules/**", "public/**", "out/**"] },
  ...compat.extends("next/core-web-vitals").map((c) => ({ ...c, files: ["**/*.{js,jsx,mjs,cjs}"] })),
  {
    files: ["**/*.{js,jsx}"],
    rules: {
      // Stylistic only: React escapes text content, and the site copy is full of apostrophes and quotes.
      "react/no-unescaped-entities": "off",
    },
  },
];
