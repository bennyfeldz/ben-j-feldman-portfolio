import type { SanityImageSource } from "@sanity/image-url";
import { stegaClean } from "next-sanity";

import { urlForImage } from "@/sanity/lib/image";

type ImageWithFocus = object & { hotspot?: object | null };

// Vercel gives its address without the https://.
const VERCEL_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || (VERCEL_HOST ? `https://${VERCEL_HOST}` : "http://localhost:3000");
export const DEFAULT_NAME = "Your name";
export const DEFAULT_TAGLINE = "Actor and voiceover artist";

// Where a face usually is in a tall photo, for photos with no focus point set in the Studio.
const FACE = { x: 0.5, y: 0.4, width: 1, height: 1 };

/** Sanity text with the hidden click-to-edit markers removed. */
export const plainText = (value?: string | null) => (value ? stegaClean(value).trim() || undefined : undefined);

const TITLE_COUNT = 4;
const TITLE_LIST = new Intl.ListFormat("en-US");

/** The first few titles as a phrase, such as "Hamlet, Macbeth, and Othello". */
export const listTitles = (shows: { title?: string | null }[] = []) =>
  TITLE_LIST.format(shows.flatMap(({ title }) => plainText(title) ?? []).slice(0, TITLE_COUNT));

/** Turns "Ben J. Feldman" into "BJF". Initials are returned unchanged. */
export function initials(name: string) {
  if (/^[A-Z]{2,4}$/.test(name)) return name;
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join("");
}

const wordWidth = (word: string) =>
  [...word].reduce((width, letter) => width + (/[mw]/i.test(letter) ? 1.5 : /[ijl.,'’]/i.test(letter) ? 0.55 : 1), 0);

/** Roughly how wide the longest word is, counted in average letters. */
export const longestWord = (text: string) => Math.max(...text.split(/\s+/).map(wordWidth));

/** The address of an image cropped around its focus point. */
export const cropImage = (source: ImageWithFocus, width: number, height: number) =>
  urlForImage({ ...source, hotspot: source.hotspot ?? FACE } as SanityImageSource)
    .width(width)
    .height(height)
    .fit("crop")
    .url();
