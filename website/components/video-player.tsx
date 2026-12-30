"use client";

import { useState } from "react";
import { Play } from "lucide-react";

import { startWithoutCaptions } from "@/lib/captions";

type Props = { title: string; label?: string; embedUrl: string; isFlipped?: boolean; children?: React.ReactNode };

const focusPlayer = (player: HTMLIFrameElement | null) => {
  player?.focus();
};

function openReel(player: HTMLIFrameElement) {
  player.focus();
  return startWithoutCaptions(player);
}

/** A video cover that plays when pressed. With a label, it's a blob that opens into a rectangle. */
export function VideoPlayer({ title, label, embedUrl, isFlipped = false, children }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const blob = isFlipped ? "clip-blob-flipped" : "clip-blob";
  const shape = label && !isPlaying ? blob : "clip-open";

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-steel transition-[clip-path] duration-700 ease-in-out motion-reduce:transition-none ${shape}`}
    >
      {children}
      <button
        type="button"
        onClick={() => setIsPlaying(true)}
        inert={isPlaying}
        aria-label={`Play ${title}`}
        className="group absolute inset-0 cursor-pointer text-left text-white transition-opacity duration-300 outline-none inert:opacity-0"
      >
        {label && <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />}
        <span
          className={`absolute inset-x-0 bottom-0 flex items-center gap-4 sm:gap-5 ${label ? "px-[9%] pb-[9%]" : "p-4"}`}
        >
          <span
            className={`grid shrink-0 place-items-center rounded-full bg-sky text-on-block outline-offset-4 outline-white transition-transform group-hover:scale-110 group-focus-visible:outline-3 motion-reduce:transition-none ${label ? "size-14 sm:size-16" : "size-11"}`}
          >
            <Play aria-hidden className={`translate-x-px fill-current ${label ? "size-6 sm:size-7" : "size-5"}`} />
          </span>
          {label && <span className="font-display text-4xl leading-none text-balance sm:text-5xl">{label}</span>}
        </span>
      </button>
      {isPlaying && (
        <iframe
          ref={label ? openReel : focusPlayer}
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
