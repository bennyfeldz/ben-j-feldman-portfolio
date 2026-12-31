import type { StegaBranded } from "next-sanity";

import { monthAndYear } from "@/lib/months";
import { plainText } from "@/lib/site";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity.types";
import { urlForImage } from "@/sanity/lib/image";

const PHOTO_WIDTH = 2000;

/** The home page content, with or without click-to-edit markers in its text. */
export type HomePage = HOME_PAGE_QUERY_RESULT | StegaBranded<HOME_PAGE_QUERY_RESULT>;

type SanityShow = NonNullable<HomePage>["shows"][number];
type SanityPhoto = NonNullable<SanityShow["photos"]>[number];

type Production = { id: string; title: string; details: string[] };

export type Photo = {
  key: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  focus: { x: number; y: number };
  preview?: string;
  production?: Production;
  editTarget?: string;
};

function toProduction({
  _id: id,
  title,
  role,
  format,
  company,
  location,
  director,
  month,
  year,
}: SanityShow): Production {
  const lines = [
    [role, format],
    [director && `Directed by ${director}`],
    [location, company, monthAndYear(month, year)],
  ];
  return { id, title, details: lines.map((line) => line.filter(Boolean).join(", ")).filter(Boolean) };
}

function toPhoto(photo: SanityPhoto, index: number, name: string, production?: Production): Photo | null {
  if (!photo.asset || !photo.aspectRatio) return null;

  const { top = 0, bottom = 0, left = 0, right = 0 } = photo.crop ?? {};
  const ratio = (photo.aspectRatio * (1 - left - right)) / (1 - top - bottom);
  const { x = 0.5, y = 0.5 } = photo.hotspot ?? {};

  const subject = production ? `${name} in ${plainText(production.title)}` : name;

  return {
    key: `${production?.id ?? "other"}-${photo._key}`,
    src: urlForImage(photo).width(PHOTO_WIDTH).url(),
    alt: plainText(photo.alt) ?? `${subject}, photo ${index + 1}`,
    width: PHOTO_WIDTH,
    height: Math.round(PHOTO_WIDTH / ratio),
    focus: { x: (x - left) / (1 - left - right), y: (y - top) / (1 - top - bottom) },
    preview: photo.preview ?? undefined,
    production,
  };
}

/** Every photo in the gallery, newest show first, then the ones that aren't from a show. */
export function getPhotos(home: HomePage, name: string) {
  const groups = [
    ...(home?.shows ?? []).map((show) => ({ photos: show.photos, production: toProduction(show) })),
    { photos: home?.gallery?.photos, production: undefined },
  ];

  return groups
    .flatMap(({ photos, production }) => (photos ?? []).map((photo, index) => toPhoto(photo, index, name, production)))
    .filter((photo) => photo !== null);
}

/** Reorders photos so each show takes turns. */
export function mixShows(photos: Photo[]) {
  const counts = new Map<string | undefined, number>();

  return photos
    .map((photo) => {
      const turn = counts.get(photo.production?.id) ?? 0;
      counts.set(photo.production?.id, turn + 1);
      return { photo, turn };
    })
    .sort((a, b) => a.turn - b.turn)
    .map(({ photo }) => photo);
}
