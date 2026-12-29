import { toPhoto, type HomePage } from "@/lib/photos";
import { DEFAULT_NAME, plainText } from "@/lib/site";
import { videoEmbedUrl } from "@/lib/video";

type SanityReel = NonNullable<HomePage>["demoReel"];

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
export function getSections(home: HomePage) {
  const name = plainText(home?.name) ?? DEFAULT_NAME;
  const photos = (home?.gallery?.photos ?? [])
    .map((photo, index) => toPhoto(photo, index, name))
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
