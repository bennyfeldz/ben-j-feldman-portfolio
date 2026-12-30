const YOUTUBE_ID = /^[\w-]{11}$/;
const YOUTUBE_PATHS = ["embed", "live", "shorts"];
const CHANNEL_PATH = /^\/(@[^/]+|channel\/UC[\w-]{22}|(c|user)\/[^/]+)/;

/** The player address for a YouTube video ID, or null if the ID isn't valid. */
export function youtubeEmbed(id?: string | null) {
  if (!id || !YOUTUBE_ID.test(id)) return null;
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&enablejsapi=1`;
}

function vimeoEmbed(path: string[], hashParam: string | null) {
  const index = path.indexOf("video") + 1;
  if (!/^\d+$/.test(path[index] ?? "")) return null;

  // Unlisted Vimeo videos need the code that follows their ID.
  const hash = hashParam ?? path[index + 1];
  const params = new URLSearchParams({ autoplay: "1", dnt: "1", ...(hash ? { h: hash } : {}) });
  return `https://player.vimeo.com/video/${path[index]}?${params}`;
}

/** The player address for a YouTube or Vimeo link, or null if it isn't a link to one video. */
export function videoEmbedUrl(link?: string | null) {
  if (!link || !URL.canParse(link)) return null;

  const url = new URL(link);
  const host = url.hostname.replace(/^(www|m|player)\./, "");
  const path = url.pathname.split("/").filter(Boolean);

  if (host === "youtu.be") return youtubeEmbed(path[0]);
  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    return youtubeEmbed(YOUTUBE_PATHS.includes(path[0]) ? path[1] : url.searchParams.get("v"));
  }
  if (host === "vimeo.com") return vimeoEmbed(path, url.searchParams.get("h"));
  return null;
}

/** The address of a YouTube channel, or null if the link isn't to one. */
export function channelUrl(link?: string | null) {
  if (!link || !URL.canParse(link)) return null;

  const { hostname, pathname } = new URL(link);
  const path = pathname.match(CHANNEL_PATH)?.[0];
  return path && /^((www|m)\.)?youtube\.com$/.test(hostname) ? `https://www.youtube.com${path}` : null;
}
