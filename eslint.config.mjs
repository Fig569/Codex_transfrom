import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
  globalIgnores([
    "build/**",
    "dist/**",
    "node_modules/**",
    "release-stage/**",
    ".wrangler/**",
  ]),
]);

export default eslintConfig;
