import { toPhoto, type HomePage } from "@/lib/photos";
import { DEFAULT_NAME, plainText } from "@/lib/site";
import { channelUrl, videoEmbedUrl } from "@/lib/video";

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

/** The sections and pages that are ready to show. Empty ones are null. */
export function getSections(home: HomePage) {
  const name = plainText(home?.name) ?? DEFAULT_NAME;
  const photos = (home?.gallery?.photos ?? [])
    .map((photo, index) => toPhoto(photo, index, name))
    .filter((photo) => photo !== null);

  const demo = toReel("demo-reel", home?.demoReel, "Demo reel");
  const voiceover = toReel("voiceover-reel", home?.voiceoverReel, "Voiceover reel");
  const channel = channelUrl(plainText(home?.videos?.channel));

  return {
    demo,
    voiceover,
    reels: demo && voiceover ? { href: "/#reels", heading: "Reels" } : (demo ?? voiceover),
    videos: channel ? { href: "/videos", heading: home?.videos?.heading || "Videos", channel } : null,
    gallery: photos.length
      ? {
          id: "gallery",
          href: "/gallery",
          heading: home?.gallery?.heading || "Gallery",
          linkLabel: home?.galleryLinkLabel || "See all photos",
          photos,
        }
      : null,
  };
}
