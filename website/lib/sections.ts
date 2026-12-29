import { toPhoto } from "@/lib/photos";
import { DEFAULT_NAME, plainText } from "@/lib/site";
import { videoEmbedUrl } from "@/lib/video";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity.types";

type SanityReel = NonNullable<HOME_PAGE_QUERY_RESULT>["demoReel"];

function toReel(id: string, reel: SanityReel | undefined, defaultHeading: string) {
  const embedUrl = videoEmbedUrl(plainText(reel?.url));
  if (!embedUrl) return null;

  return {
    id,
    href: `/#${id}`,
    heading: reel?.heading || defaultHeading,
    embedUrl,
    cover: reel?.cover?.asset ? reel.cover : null,
  };
}

/** The home page sections that are ready to show. Empty ones are null. */
export function getSections(home: HOME_PAGE_QUERY_RESULT) {
  const name = plainText(home?.name) ?? DEFAULT_NAME;
  const photos = (home?.gallery?.photos ?? [])
    .map((photo, index) => toPhoto(photo, `${name}, photo ${index + 1}`))
    .filter((photo) => photo !== null);

  return {
    demo: toReel("demo-reel", home?.demoReel, "Demo reel"),
    voiceover: toReel("voiceover-reel", home?.voiceoverReel, "Voiceover reel"),
    gallery: photos.length
      ? {
          id: "gallery",
          href: "/gallery",
          heading: home?.gallery?.heading || "Gallery",
          linkLabel: home?.gallery?.linkLabel || "See all photos",
          photos,
        }
      : null,
  };
}
