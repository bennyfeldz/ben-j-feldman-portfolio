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
    await withTransition(() => flushSync(() => setSelectedId(id)));
    // A quick second click still needs the attribute.
    if (change === latestChange.current) gallery.current?.toggleAttribute("data-filtering", false);
  };

  return (
    <div ref={gallery}>
      <div
        role="group"
        aria-label="Filter by show or film"
        className="mb-8 flex flex-wrap gap-3 in-data-filtering:[view-transition-name:filters]"
      >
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
