import { defineCliConfig } from "sanity/cli";

import { dataset, projectId } from "./project";

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost: "benjfeldman",
  deployment: {
    autoUpdates: true,
  },
  typegen: {
    enabled: false,
    // Folders that contain Sanity queries.
    path: ["../website/app/**/*.{ts,tsx}", "../website/components/**/*.{ts,tsx}", "../website/sanity/**/*.{ts,tsx}"],
    schema: "schema.json",
    generates: "../website/sanity.types.ts",
    overloadClientMethods: true,
  },
});
