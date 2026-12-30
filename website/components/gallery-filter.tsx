"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { PhotoGallery } from "@/components/photo-gallery";
import type { Photo } from "@/lib/photos";
import { withTransition } from "@/lib/view-transition";

type Props = { photos: Photo[] };

const BUTTON = "min-h-11 cursor-pointer border-2 border-ink px-4 py-1.5 font-semibold";
const SELECTED = "bg-ink text-page";
const UNSELECTED = "hover:bg-ink/10";

// Animating only what's on screen keeps a large gallery smooth.
function markMovingPhotos(gallery: HTMLElement | null) {
  for (const photo of gallery?.querySelectorAll("li") ?? []) {
    const { top, bottom } = photo.getBoundingClientRect();
    photo.toggleAttribute("data-moving", bottom > 0 && top < window.innerHeight);
  }
}

/** The gallery, with a button for each show or film that has photos. */
export function GalleryFilter({ photos }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const latestChange = useRef(0);

  const productions = [
    ...new Map(photos.flatMap(({ production }) => (production ? [[production.id, production.title]] : []))),
  ].map(([id, title]) => ({ id, title }));
  const isSplit = productions.length > 1 || (productions.length === 1 && photos.some((photo) => !photo.production));

  if (!isSplit) return <PhotoGallery photos={photos} />;

  const selected = productions.find(({ id }) => id === selectedId);
  const visible = selected ? photos.filter(({ production }) => production?.id === selected.id) : photos;

  const select = async (id: string | null) => {
    if (id === (selected?.id ?? null)) return;
    const change = ++latestChange.current;

    gallery.current?.toggleAttribute("data-filtering", true);
    markMovingPhotos(gallery.current);
    await withTransition(() => {
      flushSync(() => setSelectedId(id));
      markMovingPhotos(gallery.current);
    });
    // A quick second click still needs the attributes.
    if (change !== latestChange.current) return;
    gallery.current?.toggleAttribute("data-filtering", false);
    gallery.current?.querySelectorAll("[data-moving]").forEach((photo) => photo.removeAttribute("data-moving"));
  };

  return (
    <div ref={gallery}>
      <div role="group" aria-label="Filter by show or film" className="mb-8 flex flex-wrap gap-3">
        {[{ id: null, title: "All" }, ...productions].map(({ id, title }) => {
          const isSelected = id === (selected?.id ?? null);
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => select(id)}
              className={`${BUTTON} ${isSelected ? SELECTED : UNSELECTED}`}
            >
              {title}
            </button>
          );
        })}
      </div>
      <PhotoGallery photos={visible} />
    </div>
  );
}
