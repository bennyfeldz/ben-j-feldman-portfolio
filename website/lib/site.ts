import type { SanityImageSource } from "@sanity/image-url";
import { stegaClean } from "next-sanity";

import { urlForImage } from "@/sanity/lib/image";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const DEFAULT_NAME = "Your name";
export const DEFAULT_TAGLINE = "Actor and voiceover artist";

const SHARE_WIDTH = 1200;
const SHARE_HEIGHT = 630;

/** Sanity text with the hidden click-to-edit markers removed. */
export const plainText = (value?: string | null) => (value ? stegaClean(value).trim() || undefined : undefined);

/** Turns "Ben J. Feldman" into "BJF". Initials are returned unchanged. */
export function initials(name: string) {
  if (/^[A-Z]{2,4}$/.test(name)) return name;
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join("");
}

/** An image cropped for link previews. */
export function shareImage(source: SanityImageSource, alt: string) {
  return {
    url: urlForImage(source).width(SHARE_WIDTH).height(SHARE_HEIGHT).fit("crop").url(),
    width: SHARE_WIDTH,
    height: SHARE_HEIGHT,
    alt,
  };
}
