import { notFound } from "next/navigation";

import { getChannelVideos } from "@/lib/channel-videos";
import { getSections } from "@/lib/sections";
import { CARD_SIZE, filmCard } from "@/lib/share-card";
import { DEFAULT_NAME, plainText } from "@/lib/site";
import { videoStill } from "@/lib/video-still";
import { fetchPublished } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY } from "@/sanity/lib/queries";

export const alt = "The latest videos on a strip of film";
export const size = CARD_SIZE;
export const contentType = "image/jpeg";
export const revalidate = 3600;

const VIDEO_COUNT = 3;

export default async function VideosImage() {
  const home = await fetchPublished(HOME_PAGE_QUERY);
  const { videos } = getSections(home);
  if (!videos) notFound();

  const latest = (await getChannelVideos(videos.channel)).slice(0, VIDEO_COUNT);
  const stills = await Promise.all(latest.map(({ embedUrl }) => videoStill(embedUrl)));

  return filmCard({
    heading: videos.heading,
    name: plainText(home?.name) ?? DEFAULT_NAME,
    pictures: stills.filter((src) => src !== null).map((src) => ({ src, ratio: 16 / 9 })),
  });
}
