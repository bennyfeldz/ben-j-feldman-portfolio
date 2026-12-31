import { CARD_SIZE, headshotCard, jpegUrl } from "@/lib/share-card";
import { cropImage, DEFAULT_NAME, DEFAULT_TAGLINE, plainText } from "@/lib/site";
import { fetchPublished } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export const alt = "Headshot and name";
export const size = CARD_SIZE;
export const contentType = "image/jpeg";
export const revalidate = 3600;

export default async function HomeImage() {
  const [home, settings] = await Promise.all([fetchPublished(HOME_PAGE_QUERY), fetchPublished(SITE_SETTINGS_QUERY)]);

  if (settings?.shareImage?.asset) {
    const image = await fetch(jpegUrl(cropImage(settings.shareImage, size.width, size.height)));
    return new Response(image.body, { headers: { "Content-Type": contentType } });
  }

  return headshotCard({
    heading: plainText(home?.name) ?? DEFAULT_NAME,
    tagline: plainText(home?.tagline) ?? DEFAULT_TAGLINE,
    headshot: home?.headshot,
  });
}
