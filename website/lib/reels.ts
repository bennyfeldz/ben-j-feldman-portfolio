import { plainText } from "@/lib/site";
import { videoEmbedUrl } from "@/lib/video";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity.types";

/** The reels that are ready to show. A reel without a video or audio file is left out. */
export function getReels(home: HOME_PAGE_QUERY_RESULT) {
  const embedUrl = videoEmbedUrl(plainText(home?.demoReel?.url));
  const audioUrl = plainText(home?.voiceoverReel?.audioUrl);

  return {
    demo: embedUrl
      ? {
          id: "demo-reel",
          heading: home?.demoReel?.heading || "Demo reel",
          embedUrl,
          cover: home?.demoReel?.cover?.asset ? home.demoReel.cover : null,
        }
      : null,
    voiceover: audioUrl
      ? { id: "voiceover-reel", heading: home?.voiceoverReel?.heading || "Voiceover reel", audioUrl }
      : null,
  };
}
