import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "Ayoola_Samuel_Portfolio_Handover_v1.0/**",
    "MY PERSONAL PORTFOLIO PLAN/**",
    "My Portfolio Plan-20261216T103253Z-1-001/**",
  ]),
]);

export default eslintConfig;
