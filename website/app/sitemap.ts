import type { MetadataRoute } from "next";

import { getContact } from "@/lib/contact";
import { getResume } from "@/lib/resume";
import { getSections } from "@/lib/sections";
import { SITE_URL } from "@/lib/site";
import { client } from "@/sanity/lib/client";
import { HOME_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [home, settings] = await Promise.all([client.fetch(HOME_PAGE_QUERY), client.fetch(SITE_SETTINGS_QUERY)]);
  const edited = [home?._updatedAt, settings?._updatedAt].filter((date) => date !== undefined).sort();

  return [
    { url: SITE_URL, lastModified: edited.at(-1) },
    ...(getSections(home).gallery ? [{ url: `${SITE_URL}/gallery`, lastModified: home?.gallery?._updatedAt }] : []),
    ...(getResume(settings?.resumeUrl) ? [{ url: `${SITE_URL}/resume`, lastModified: settings?._updatedAt }] : []),
    ...(getContact(settings) ? [{ url: `${SITE_URL}/contact`, lastModified: settings?._updatedAt }] : []),
  ];
}
