import nextVitals from "eslint-config-next/core-web-vitals";

import { baseConfig } from "../eslint.base.mjs";

export default [
  ...nextVitals,
  ...baseConfig,
  {
    ignores: ["node_modules", ".next", "out", "build", "next-env.d.ts", "sanity.types.ts"],
  },
];
