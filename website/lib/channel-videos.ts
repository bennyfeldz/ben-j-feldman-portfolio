import { setTimeout as wait } from "node:timers/promises";
import { unstable_cache } from "next/cache";

import { youtubeEmbed } from "@/lib/video";

export type ChannelVideo = { id: string; title: string; published: string; embedUrl: string };

type UploadsResponse = {
  items?: { snippet?: { title?: string }; contentDetails?: { videoId?: string; videoPublishedAt?: string } }[];
};

const ONE_HOUR = 60 * 60;
const ONE_WEEK = ONE_HOUR * 24 * 7;
const FIVE_MINUTES = 60 * 5;
const RETRY_FOR_MS = 25_000;
const RETRY_DELAY_MS = 1500;
const TIMEOUT_MS = 3000;
const ENTITIES: Record<string, string> = { "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&amp;": "&" };

const decode = (text: string) => text.replace(/&(lt|gt|quot|#39|amp);/g, (entity) => ENTITIES[entity]);

function toVideo(id?: string, title?: string, published?: string): ChannelVideo[] {
  const embedUrl = youtubeEmbed(id);
  return id && title && published && embedUrl ? [{ id, title, published, embedUrl }] : [];
}

// YouTube often turns away requests for a few seconds at a time.
async function load(url: string, headers?: HeadersInit, giveUpAt = Date.now() + RETRY_FOR_MS): Promise<string> {
  try {
    // The signal also stops Next.js from reusing the last failed answer.
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`YouTube answered ${response.status} for ${url}`);
    return await response.text();
  } catch (error) {
    if (Date.now() > giveUpAt) throw error;
    await wait(RETRY_DELAY_MS);
    return load(url, headers, giveUpAt);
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

async function loadFromApi(channelId: string, key: string) {
  const params = new URLSearchParams({
    part: "snippet,contentDetails",
    maxResults: "15",
    // A channel's uploads playlist has the same ID, starting with UU instead of UC.
    playlistId: channelId.replace("UC", "UU"),
  });
  const url = `https://www.googleapis.com/youtube/v3/playlistItems?${params}`;
  const { items = [] }: UploadsResponse = JSON.parse(await load(url, { "X-Goog-Api-Key": key }));

  return items.flatMap(({ snippet, contentDetails }) =>
    toVideo(contentDetails?.videoId, snippet?.title, contentDetails?.videoPublishedAt)
  );
}

async function loadFromFeed(channelId: string) {
  const feed = await load(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);

  return feed
    .split("<entry>")
    .slice(1)
    .flatMap((entry) => {
      const title = entry.match(/<title>(.*?)<\/title>/)?.[1];
      return toVideo(
        entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1],
        title && decode(title),
        entry.match(/<published>(.*?)<\/published>/)?.[1]
      );
    });
}

// Errors are thrown so the last good list stays cached while YouTube is down.
const loadVideos = unstable_cache(
  async (channel: string) => {
    const id = channel.match(/\/channel\/(UC[\w-]{22})$/)?.[1] ?? (await findChannelId(channel));
    return process.env.YOUTUBE_API_KEY ? loadFromApi(id, process.env.YOUTUBE_API_KEY) : loadFromFeed(id);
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
