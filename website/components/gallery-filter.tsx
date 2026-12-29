"use client";

import { useState } from "react";

import { PhotoGallery } from "@/components/photo-gallery";
import type { Photo } from "@/lib/photos";

type Props = { photos: Photo[] };

const BUTTON = "min-h-11 cursor-pointer border-2 border-ink px-4 py-1.5 font-semibold transition-colors";
const SELECTED = "bg-ink text-page";
const UNSELECTED = "hover:bg-ink/10";

/** The gallery, with a button for each show or film that has photos. */
export function GalleryFilter({ photos }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const productions = [
    ...new Map(photos.flatMap(({ production }) => (production ? [[production.id, production.title]] : []))),
  ].map(([id, title]) => ({ id, title }));
  const isSplit = productions.length > 1 || (productions.length === 1 && photos.some((photo) => !photo.production));

  if (!isSplit) return <PhotoGallery photos={photos} />;

  const selected = productions.find(({ id }) => id === selectedId);
  const visible = selected ? photos.filter(({ production }) => production?.id === selected.id) : photos;

  return (
    <>
      <div role="group" aria-label="Filter by show or film" className="mb-8 flex flex-wrap gap-3">
        {[{ id: null, title: "All" }, ...productions].map(({ id, title }) => {
          const isSelected = id === (selected?.id ?? null);
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(id)}
              className={`${BUTTON} ${isSelected ? SELECTED : UNSELECTED}`}
            >
              {title}
            </button>
          );
        })}
      </div>
      <PhotoGallery photos={visible} />
    </>
  );
}
