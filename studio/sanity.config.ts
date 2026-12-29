import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { dataset, projectId } from "./project";
import { schemaTypes } from "./schemaTypes";
import { isSingleton, structure } from "./structure";

const previewUrl = process.env.SANITY_STUDIO_PREVIEW_URL || "http://localhost:3000";
const previewOrigin = /^https?:\/\//.test(previewUrl) ? previewUrl : `https://${previewUrl}`;

const SINGLETON_ACTIONS = new Set(["publish", "discardChanges", "restore"]);

const HOME = { title: "Home page", href: "/" };
const RESUME = { title: "Resume", href: "/resume" };
const GALLERY = { title: "Gallery", href: "/gallery" };

export default defineConfig({
  name: "default",
  title: "Website editor",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
  },
  plugins: [
    presentationTool({
      title: "Edit website",
      previewUrl: {
        origin: previewOrigin,
        preview: "/",
        previewMode: {
          enable: "/api/draft-mode/enable",
        },
      },
      resolve: {
        mainDocuments: [
          { route: "/", type: "homePage" },
          { route: "/gallery", type: "gallery" },
          { route: "/resume", type: "siteSettings" },
        ],
        locations: {
          homePage: { locations: [HOME] },
          gallery: { locations: [GALLERY, HOME] },
          siteSettings: { locations: [HOME, RESUME] },
          production: { locations: [GALLERY] },
        },
      },
    }),
    structureTool({ title: "All content", structure }),
  ],
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },
  document: {
    newDocumentOptions: (prev) => prev.filter(({ templateId }) => !isSingleton(templateId)),
    actions: (prev, { schemaType }) =>
      isSingleton(schemaType) ? prev.filter(({ action }) => action && SINGLETON_ACTIONS.has(action)) : prev,
  },
});
