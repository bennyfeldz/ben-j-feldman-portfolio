"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type Props = { title: string; label: string; embedUrl: string; isFlipped?: boolean; children?: React.ReactNode };

const focusPlayer = (player: HTMLIFrameElement | null) => {
  player?.focus();
};

/** A blob-shaped picture with a title and play button. Pressing it opens the shape into a rectangle and plays the video. */
export function VideoPlayer({ title, label, embedUrl, isFlipped = false, children }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const blob = isFlipped ? "clip-blob-flipped" : "clip-blob";

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-steel transition-[clip-path] duration-700 ease-in-out motion-reduce:transition-none ${isPlaying ? "clip-open" : blob}`}
    >
      {children}
      <button
        type="button"
        onClick={() => setIsPlaying(true)}
        inert={isPlaying}
        aria-label={`Play ${title}`}
        className="group absolute inset-0 cursor-pointer text-left text-white transition-opacity duration-300 outline-none inert:opacity-0"
      >
        <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex items-center gap-4 px-[9%] pb-[9%] sm:gap-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sky text-on-block outline-offset-4 outline-white transition-transform group-hover:scale-110 group-focus-visible:outline-3 motion-reduce:transition-none sm:size-16">
            <Play aria-hidden className="size-6 translate-x-0.5 fill-current sm:size-7" />
          </span>
          <span className="font-display text-4xl leading-none text-balance sm:text-5xl">{label}</span>
        </span>
      </button>
      {isPlaying && (
        <iframe
          ref={focusPlayer}
          src={embedUrl}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          onLoad={() => setIsLoaded(true)}
          className={`absolute inset-0 size-full bg-black transition-opacity duration-500 ${isLoaded ? "" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
