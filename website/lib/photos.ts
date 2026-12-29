import type { StegaBranded } from "next-sanity";

import { monthAndYear } from "@/lib/months";
import { plainText } from "@/lib/site";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity.types";
import { urlForImage } from "@/sanity/lib/image";

const PHOTO_WIDTH = 2000;

/** The home page content, with or without click-to-edit markers in its text. */
export type HomePage = HOME_PAGE_QUERY_RESULT | StegaBranded<HOME_PAGE_QUERY_RESULT>;

type SanityPhoto = NonNullable<NonNullable<NonNullable<HomePage>["gallery"]>["photos"]>[number];

type Production = { id: string; title: string; details: string[] };

export type Photo = {
  key: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  preview?: string;
  production?: Production;
};

function toProduction(production: SanityPhoto["production"]): Production | undefined {
  if (!production?.title) return undefined;

  const { _id: id, title, role, format, company, month, year } = production;
  const lines = [
    [role, format],
    [company, monthAndYear(month, year)],
  ];
  return { id, title, details: lines.map((line) => line.filter(Boolean).join(", ")).filter(Boolean) };
}

/** A gallery photo at its cropped size, or null while its upload is unfinished. */
export function toPhoto(photo: SanityPhoto, index: number, name: string): Photo | null {
  if (!photo.asset || !photo.aspectRatio) return null;

  const { top = 0, bottom = 0, left = 0, right = 0 } = photo.crop ?? {};
  const ratio = (photo.aspectRatio * (1 - left - right)) / (1 - top - bottom);

  const production = toProduction(photo.production);
  const subject = production ? `${name} in ${plainText(production.title)}` : name;

  return {
    key: photo._key,
    src: urlForImage(photo).width(PHOTO_WIDTH).url(),
    alt: plainText(photo.alt) ?? `${subject}, photo ${index + 1}`,
    width: PHOTO_WIDTH,
    height: Math.round(PHOTO_WIDTH / ratio),
    preview: photo.preview ?? undefined,
    production,
  };
}
