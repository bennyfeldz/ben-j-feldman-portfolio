"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type Props = { title: string; label: string; embedUrl: string; children?: React.ReactNode };

const focusPlayer = (player: HTMLIFrameElement | null) => {
  player?.focus();
};

/** Shows a picture with a title and play button, and loads the video once it's pressed. */
export function VideoPlayer({ title, label, embedUrl, children }: Props) {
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
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-[#006daa] text-left text-white"
    >
      {children}
      <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5 sm:gap-5 sm:p-8">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-[#061a40] transition-transform group-hover:scale-110 motion-reduce:transition-none sm:size-16">
          <Play aria-hidden className="size-6 translate-x-0.5 fill-current sm:size-7" />
        </span>
        <span className="font-display text-3xl leading-none text-balance sm:text-4xl">{label}</span>
      </span>
    </button>
  );
}
