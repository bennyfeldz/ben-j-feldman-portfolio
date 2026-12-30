import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";

import { GalleryFilter } from "@/components/gallery-filter";
import { JsonLd } from "@/components/json-ld";
import { mixShows } from "@/lib/photos";
import { pageSchema } from "@/lib/schema";
import { getSections } from "@/lib/sections";
import { DEFAULT_NAME, plainText, shareImage } from "@/lib/site";
import { editTarget } from "@/sanity/lib/edit-target";
import { sanityFetch } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const { data: home } = await sanityFetch({ query: HOME_PAGE_QUERY, stega: false });
  const { gallery } = getSections(home);
  if (!gallery) return {};

  const name = plainText(home?.name) ?? DEFAULT_NAME;
  const title = `${gallery.heading} | ${name}`;
  const description = `Photos of ${name}.`;
  const cover = [...(home?.shows ?? []), home?.gallery]
    .flatMap((group) => group?.photos ?? [])
    .find((photo) => photo.asset);
  const images = cover ? [shareImage(cover, name)] : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/gallery" },
    openGraph: { type: "website", locale: "en_US", siteName: name, url: "/gallery", title, description, images },
    twitter: { card: "summary_large_image" },
  };
}

export default async function GalleryPage() {
  const { isEnabled: isDraftMode } = await draftMode();
  const { data: home } = await sanityFetch({ query: HOME_PAGE_QUERY });
  const { gallery } = getSections(home);
  if (!gallery) notFound();

  const photos = mixShows(gallery.photos).map((photo) => ({
    ...photo,
    editTarget: isDraftMode && photo.production ? editTarget("photos", "production", photo.production.id) : undefined,
  }));

  return (
    <main
      data-sanity={isDraftMode ? editTarget("photos", "gallery") : undefined}
      className="mx-auto w-full max-w-7xl flex-1 px-6 pt-6 pb-12 sm:px-10"
    >
      <JsonLd schema={pageSchema(home, { type: "ImageGallery", path: gallery.href, heading: gallery.heading })} />
      <h1 className="mb-8 font-display text-7xl leading-none text-balance sm:text-8xl lg:mb-12">{gallery.heading}</h1>
      <GalleryFilter photos={photos} />
    </main>
  );
}
