import { createDataAttribute } from "next-sanity";

import { dataset, projectId, studioUrl } from "../env";

/** Marks a home page field as click-to-edit in the Studio preview. */
export const editTarget = (path: string) =>
  createDataAttribute({
    baseUrl: studioUrl,
    projectId,
    dataset,
    id: "homePage",
    type: "homePage",
    path,
  }).toString();
