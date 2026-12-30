import { defineConfig, type AssetSource } from "sanity";
import { media, mediaAssetSource } from "sanity-plugin-media";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { dataset, projectId } from "./project";
import { schemaTypes } from "./schemaTypes";
import { isSingleton, structure } from "./structure";

const previewUrl = process.env.SANITY_STUDIO_PREVIEW_URL || "http://localhost:3000";
const previewOrigin = /^https?:\/\//.test(previewUrl) ? previewUrl : `https://${previewUrl}`;

const SINGLETON_ACTIONS = new Set(["publish", "discardChanges", "restore"]);

const onlyMedia = (sources: AssetSource[]) => sources.filter(({ name }) => name === mediaAssetSource.name);

const HOME = { title: "Home page", href: "/" };
const RESUME = { title: "Resume", href: "/resume" };
const CONTACT = { title: "Contact", href: "/contact" };
const GALLERY = { title: "Gallery", href: "/gallery" };
const VIDEOS = { title: "Videos", href: "/videos" };

export default defineConfig({
  name: "default",
  title: "Ben J. Feldman Portfolio",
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
          { route: "/videos", type: "videos" },
          { route: "/resume", type: "siteSettings" },
          { route: "/contact", type: "siteSettings" },
        ],
        locations: {
          homePage: { locations: [HOME] },
          gallery: { locations: [GALLERY, HOME] },
          siteSettings: { locations: [HOME, RESUME, CONTACT] },
          production: { locations: [RESUME, GALLERY, HOME] },
          videos: { locations: [VIDEOS] },
        },
      },
    }),
    structureTool({ title: "All content", structure }),
    media(),
  ],
  form: {
    image: { assetSources: onlyMedia },
    file: { assetSources: onlyMedia },
  },
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },
  document: {
    newDocumentOptions: (prev) => prev.filter(({ templateId }) => templateId === "production"),
    actions: (prev, { schemaType }) =>
      isSingleton(schemaType) ? prev.filter(({ action }) => action && SINGLETON_ACTIONS.has(action)) : prev,
  },
});
