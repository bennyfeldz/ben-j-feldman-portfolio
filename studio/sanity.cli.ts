import { defineCliConfig } from "sanity/cli";

import { dataset, projectId } from "./project";

export default defineCliConfig({
  api: { projectId, dataset },
  deployment: {
    autoUpdates: true,
  },
  typegen: {
    enabled: false,
    // Listed explicitly rather than `**/*` so typegen doesn't crawl node_modules and .next
    path: ["../website/app/**/*.{ts,tsx}", "../website/components/**/*.{ts,tsx}", "../website/sanity/**/*.{ts,tsx}"],
    schema: "schema.json",
    generates: "../website/sanity.types.ts",
    overloadClientMethods: true,
  },
});
