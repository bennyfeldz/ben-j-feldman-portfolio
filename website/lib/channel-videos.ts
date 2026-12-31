import { setTimeout as wait } from "node:timers/promises";
import { unstable_cache } from "next/cache";

import { youtubeEmbed } from "@/lib/video";

export type ChannelVideo = { id: string; title: string; published: string; embedUrl: string };

const ONE_HOUR = 60 * 60;
const ONE_WEEK = ONE_HOUR * 24 * 7;
const FIVE_MINUTES = 60 * 5;
const RETRY_FOR_MS = 25_000;
const RETRY_DELAY_MS = 1500;
const TIMEOUT_MS = 3000;
const ENTITIES: Record<string, string> = { "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&amp;": "&" };

const decode = (text: string) => text.replace(/&(lt|gt|quot|#39|amp);/g, (entity) => ENTITIES[entity]);

// YouTube often turns away requests for a few seconds at a time.
async function load(url: string, giveUpAt = Date.now() + RETRY_FOR_MS): Promise<string> {
  try {
    // The signal also stops Next.js from reusing the last failed answer.
    const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`YouTube answered ${response.status} for ${url}`);
    return await response.text();
  } catch (error) {
    if (Date.now() > giveUpAt) throw error;
    await wait(RETRY_DELAY_MS);
    return load(url, giveUpAt);
  }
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

// Reading this makes a page without videos check again in five minutes.
const noVideos = unstable_cache(async (): Promise<ChannelVideo[]> => [], ["youtube-no-videos"], {
  revalidate: FIVE_MINUTES,
});

/** A YouTube channel's latest videos, newest first. Empty if YouTube can't be reached. */
export async function getChannelVideos(channel: string) {
  try {
    return await loadVideos(channel);
  } catch (error) {
    console.error("YouTube videos not loaded:", error);
    return noVideos();
  }
}
