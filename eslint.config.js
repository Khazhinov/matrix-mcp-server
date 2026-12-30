import parser from "@typescript-eslint/parser";
import ts from "@typescript-eslint/eslint-plugin";

export default [
  {
    files: ["src/**/*.ts", "tests/**/*.js"],
    languageOptions: { parser },
    plugins: { "@typescript-eslint": ts },
    rules: {
      "no-constant-condition": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "@typescript-eslint/no-misused-new": "error",
      "@typescript-eslint/no-duplicate-enum-values": "error",
    },
  },
];
