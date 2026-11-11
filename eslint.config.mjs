// Uses Next.js's recommended rules, with `eslint-config-prettier` turning off
// any rules that conflict with Prettier formatting.
import coreWebVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const config = [
  { ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts"] },
  ...coreWebVitals,
  prettier,
];

export default config;
