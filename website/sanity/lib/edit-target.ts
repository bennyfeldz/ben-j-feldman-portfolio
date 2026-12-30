import { createDataAttribute } from "next-sanity";

import { dataset, projectId, studioUrl } from "../env";

/** Marks a field as click-to-edit in the Studio preview. */
export const editTarget = (path: string, document: "homePage" | "gallery" | "videos" | "siteSettings" = "homePage") =>
  createDataAttribute({
    baseUrl: studioUrl,
    projectId,
    dataset,
    id: document,
    type: document,
    path,
  }).toString();
