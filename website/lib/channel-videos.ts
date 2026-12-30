import { unstable_cache } from "next/cache";

import { youtubeEmbed } from "@/lib/video";

export type ChannelVideo = { id: string; title: string; published: string; embedUrl: string };

const ONE_HOUR = 60 * 60;
const ONE_WEEK = ONE_HOUR * 24 * 7;
const ENTITIES: Record<string, string> = { "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&amp;": "&" };

const decode = (text: string) => text.replace(/&(lt|gt|quot|#39|amp);/g, (entity) => ENTITIES[entity]);

async function load(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`YouTube answered ${response.status} for ${url}`);
  return response.text();
}

const findChannelId = unstable_cache(
  async (channel: string) => {
    const id = (await load(channel)).match(/feeds\/videos\.xml\?channel_id=(UC[\w-]{22})/)?.[1];
    if (!id) throw new Error(`No channel ID found at ${channel}`);
    return id;
  },
  ["youtube-channel-id"],
  { revalidate: ONE_WEEK }
);

// Errors are thrown so the last good list stays cached while YouTube is down.
const loadVideos = unstable_cache(
  async (channel: string) => {
    const id = channel.match(/\/channel\/(UC[\w-]{22})$/)?.[1] ?? (await findChannelId(channel));
    const feed = await load(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`);

    return feed
      .split("<entry>")
      .slice(1)
      .flatMap((entry): ChannelVideo[] => {
        const videoId = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1];
        const title = entry.match(/<title>(.*?)<\/title>/)?.[1];
        const published = entry.match(/<published>(.*?)<\/published>/)?.[1];
        const embedUrl = youtubeEmbed(videoId);
        if (!videoId || !title || !published || !embedUrl) return [];
        return [{ id: videoId, title: decode(title), published, embedUrl }];
      });
  },
  ["youtube-channel-videos"],
  { revalidate: ONE_HOUR }
);

/** A YouTube channel's latest videos, newest first. Empty if YouTube can't be reached. */
export async function getChannelVideos(channel: string) {
  try {
    return await loadVideos(channel);
  } catch (error) {
    console.error("YouTube videos not loaded:", error);
    return [];
  }
}
