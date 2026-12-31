import { notFound } from "next/navigation";

import { getContact } from "@/lib/contact";
import { CARD_SIZE, headshotCard } from "@/lib/share-card";
import { DEFAULT_NAME, plainText } from "@/lib/site";
import { fetchPublished } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export const alt = "Headshot beside the page's title";
export const size = CARD_SIZE;
export const contentType = "image/jpeg";
export const revalidate = 3600;

export default async function ContactImage() {
  const [home, settings] = await Promise.all([fetchPublished(HOME_PAGE_QUERY), fetchPublished(SITE_SETTINGS_QUERY)]);
  const contact = getContact(settings);
  if (!contact) notFound();

  return headshotCard({
    heading: contact.heading,
    name: plainText(home?.name) ?? DEFAULT_NAME,
    headshot: home?.headshot,
  });
}
