"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type Props = { title: string; embedUrl: string; children?: React.ReactNode };

const focusPlayer = (player: HTMLIFrameElement | null) => {
  player?.focus();
};

/** Shows a cover with a play button, and loads the video once it's pressed. */
export function VideoPlayer({ title, embedUrl, children }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <iframe
        ref={focusPlayer}
        src={embedUrl}
        title={title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="aspect-video w-full bg-black"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Play ${title}`}
      className="group relative grid aspect-video w-full cursor-pointer place-items-center overflow-hidden bg-block theme-fade"
    >
      {children}
      <span className="relative grid size-20 place-items-center rounded-full bg-page text-ink transition-transform group-hover:scale-110 motion-reduce:transition-none sm:size-24">
        <Play aria-hidden className="size-8 translate-x-0.5 fill-current sm:size-10" />
      </span>
    </button>
  );
}
