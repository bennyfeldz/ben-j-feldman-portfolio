import { createDataAttribute } from "next-sanity";

import { dataset, projectId, studioUrl } from "../env";

type EditableType = "homePage" | "gallery" | "production" | "videos" | "siteSettings";

/** Marks a field as click-to-edit in the Studio preview. */
export const editTarget = (path: string, type: EditableType = "homePage", id: string = type) =>
  createDataAttribute({
    baseUrl: studioUrl,
    projectId,
    dataset,
    id,
    type,
    path,
  }).toString();
