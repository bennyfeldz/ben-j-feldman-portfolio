import type { SanityImageSource } from "@sanity/image-url";
import { stegaClean } from "next-sanity";

import { urlForImage } from "@/sanity/lib/image";

type ImageWithFocus = object & { hotspot?: object | null };

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const DEFAULT_NAME = "Your name";
export const DEFAULT_TAGLINE = "Actor and voiceover artist";

const SHARE_WIDTH = 1200;
const SHARE_HEIGHT = 630;
// Where a face usually is in a tall photo, for photos with no focus point set in the Studio.
const FACE = { x: 0.5, y: 0.4, width: 1, height: 1 };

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

/** The address of an image cropped around its focus point. */
export const cropImage = (source: ImageWithFocus, width: number, height: number) =>
  urlForImage({ ...source, hotspot: source.hotspot ?? FACE } as SanityImageSource)
    .width(width)
    .height(height)
    .fit("crop")
    .url();

/** An image cropped for link previews. */
export function shareImage(source: ImageWithFocus, alt: string) {
  return {
    url: cropImage(source, SHARE_WIDTH, SHARE_HEIGHT),
    width: SHARE_WIDTH,
    height: SHARE_HEIGHT,
    alt,
  };
}
