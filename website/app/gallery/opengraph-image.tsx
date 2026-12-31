import { notFound } from "next/navigation";

import { mixShows } from "@/lib/photos";
import { getSections } from "@/lib/sections";
import { CARD_SIZE, filmCard, jpegUrl } from "@/lib/share-card";
import { DEFAULT_NAME, plainText } from "@/lib/site";
import { fetchPublished } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY } from "@/sanity/lib/queries";

export const alt = "Recent photos on a strip of film";
export const size = CARD_SIZE;
export const contentType = "image/jpeg";
export const revalidate = 3600;

const PHOTO_COUNT = 6;
const PHOTO_WIDTH = 800;

export default async function GalleryImage() {
  const home = await fetchPublished(HOME_PAGE_QUERY);
  const { gallery } = getSections(home);
  if (!gallery) notFound();

  return filmCard({
    heading: gallery.heading,
    name: plainText(home?.name) ?? DEFAULT_NAME,
    pictures: mixShows(gallery.photos)
      .slice(0, PHOTO_COUNT)
      .map(({ src, width, height }) => ({ src: jpegUrl(src, PHOTO_WIDTH), ratio: width / height })),
  });
}
