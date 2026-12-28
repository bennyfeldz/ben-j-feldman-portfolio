import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

/** Starts a Sanity image URL that respects the crop and focus point set in the Studio. */
export function urlForImage(source: SanityImageSource) {
  return builder.image(source).auto("format").fit("max");
}
