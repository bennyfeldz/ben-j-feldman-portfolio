import { plainText } from "@/lib/site";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity.types";
import { urlForImage } from "@/sanity/lib/image";

const PHOTO_WIDTH = 2000;

type SanityPhoto = NonNullable<NonNullable<NonNullable<HOME_PAGE_QUERY_RESULT>["gallery"]>["photos"]>[number];

export type Photo = {
  key: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  preview?: string;
};

/** A gallery photo at its cropped size, or null while its upload is unfinished. */
export function toPhoto(photo: SanityPhoto, fallbackAlt: string): Photo | null {
  if (!photo.asset || !photo.aspectRatio) return null;

  const { top = 0, bottom = 0, left = 0, right = 0 } = photo.crop ?? {};
  const ratio = (photo.aspectRatio * (1 - left - right)) / (1 - top - bottom);

  return {
    key: photo._key,
    src: urlForImage(photo).width(PHOTO_WIDTH).url(),
    alt: plainText(photo.alt) ?? fallbackAlt,
    width: PHOTO_WIDTH,
    height: Math.round(PHOTO_WIDTH / ratio),
    preview: photo.preview ?? undefined,
  };
}
