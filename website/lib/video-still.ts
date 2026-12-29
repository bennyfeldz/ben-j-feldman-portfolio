const ONE_DAY = 60 * 60 * 24;

async function youtubeStill(id: string) {
  const large = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  const { ok } = await fetch(large, { method: "HEAD", next: { revalidate: ONE_DAY } });
  return ok ? large : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

async function vimeoStill(id: string, hash: string | null) {
  const video = `https://vimeo.com/${id}${hash ? `/${hash}` : ""}`;
  const params = new URLSearchParams({ url: video, width: "1280" });
  const response = await fetch(`https://vimeo.com/api/oembed.json?${params}`, { next: { revalidate: ONE_DAY } });
  if (!response.ok) return null;

  const { thumbnail_url: still }: { thumbnail_url?: string } = await response.json();
  return still ?? null;
}

/** The picture YouTube or Vimeo shows for a video, or null if there isn't one. */
export async function videoStill(embedUrl: string) {
  const { hostname, pathname, searchParams } = new URL(embedUrl);
  const id = pathname.split("/").at(-1) ?? "";

  try {
    return hostname === "player.vimeo.com" ? await vimeoStill(id, searchParams.get("h")) : await youtubeStill(id);
  } catch {
    return null;
  }
}
