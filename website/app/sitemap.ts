import type { MetadataRoute } from "next";

import { getContact } from "@/lib/contact";
import { getResume } from "@/lib/resume";
import { getSections } from "@/lib/sections";
import { SITE_URL } from "@/lib/site";
import { client } from "@/sanity/lib/client";
import { CREDITS_QUERY, HOME_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [home, settings, credits] = await Promise.all([
    client.fetch(HOME_PAGE_QUERY),
    client.fetch(SITE_SETTINGS_QUERY),
    client.fetch(CREDITS_QUERY),
  ]);
  const edited = [home?._updatedAt, settings?._updatedAt].filter((date) => date !== undefined).sort();

  const { videos, gallery } = getSections(home);
  const galleryEdits = [home?.gallery, ...(home?.shows ?? [])].flatMap((group) => group?._updatedAt ?? []).sort();
  const resumeEdits = [settings, ...credits].flatMap((source) => source?._updatedAt ?? []).sort();

  return [
    { url: SITE_URL, lastModified: edited.at(-1) },
    ...(videos ? [{ url: `${SITE_URL}/videos`, lastModified: home?.videos?._updatedAt }] : []),
    ...(gallery ? [{ url: `${SITE_URL}/gallery`, lastModified: galleryEdits.at(-1) }] : []),
    ...(getResume(settings?.resumeUrl) ? [{ url: `${SITE_URL}/resume`, lastModified: resumeEdits.at(-1) }] : []),
    ...(getContact(settings) ? [{ url: `${SITE_URL}/contact`, lastModified: settings?._updatedAt }] : []),
  ];
}
