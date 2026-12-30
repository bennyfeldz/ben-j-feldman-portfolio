type PlayerMessage = { info?: { playerState?: number } | null } | null;

const YOUTUBE_PLAYER = "https://www.youtube-nocookie.com";
const PLAYING = 1;

function isPlaying(data: unknown) {
  if (typeof data !== "string") return false;
  try {
    return (JSON.parse(data) as PlayerMessage)?.info?.playerState === PLAYING;
  } catch {
    return false;
  }
}

/** Starts a YouTube player with captions off, returning a cleanup function. Viewers can still turn captions on. */
export function startWithoutCaptions(player: HTMLIFrameElement) {
  const listeners = new AbortController();
  const { signal } = listeners;
  const send = (message: object) => player.contentWindow?.postMessage(JSON.stringify(message), YOUTUBE_PLAYER);

  if (player.src.startsWith(YOUTUBE_PLAYER)) {
    player.addEventListener("load", () => send({ event: "listening" }), { signal });
    window.addEventListener(
      "message",
      ({ source, data }) => {
        // YouTube turns captions back on if they're turned off before the video plays.
        if (source !== player.contentWindow || !isPlaying(data)) return;
        send({ event: "command", func: "unloadModule", args: ["captions"] });
        listeners.abort();
      },
      { signal }
    );
  }

  return () => listeners.abort();
}
