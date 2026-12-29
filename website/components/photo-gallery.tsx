"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { Photo } from "@/lib/photos";

type Props = { photos: Photo[] };

const CONTROL = "grid size-12 cursor-pointer place-items-center";

/** Photos in rows, each opening a larger view. */
export function PhotoGallery({ photos }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openPhoto = openIndex === null ? undefined : photos[openIndex];

  const open = (index: number) => {
    setOpenIndex(index);
    dialog.current?.showModal();
  };

  // The close event can arrive after another photo has already opened.
  const handleClose = () => {
    if (!dialog.current?.open) setOpenIndex(null);
  };

  const step = (by: number) =>
    setOpenIndex((index) => (index === null ? index : (index + by + photos.length) % photos.length));

  const handleKeyDown = ({ key }: React.KeyboardEvent) => {
    if (key === "ArrowLeft") step(-1);
    if (key === "ArrowRight") step(1);
  };

  return (
    <>
      <ul className="flex flex-wrap gap-3 after:grow-99999 sm:gap-4">
        {photos.map((photo, index) => (
          <li
            key={photo.key}
            style={{ "--ratio": photo.width / photo.height } as React.CSSProperties}
            className="max-w-full grow-[calc(var(--ratio)*100)] basis-[calc(var(--ratio)*11rem)] sm:basis-[calc(var(--ratio)*13rem)] lg:basis-[calc(var(--ratio)*18rem)]"
          >
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => open(index)}
              className="block w-full cursor-pointer"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 640px) 40rem, 100vw"
                {...(photo.preview ? { placeholder: "blur" as const, blurDataURL: photo.preview } : {})}
                className="h-auto w-full"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={handleClose}
        onKeyDown={handleKeyDown}
        className="dark m-0 h-dvh max-h-none w-screen max-w-none bg-page text-ink open:flex open:flex-col"
      >
        <div className="flex items-center justify-between p-3">
          <p aria-live="polite" className="pl-3 font-semibold">
            {openIndex !== null && `${openIndex + 1} of ${photos.length}`}
          </p>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={CONTROL}>
            <X aria-hidden className="size-7" />
          </button>
        </div>

        <div className="relative mx-4 min-h-0 flex-1">
          {openPhoto && (
            <Image
              key={openPhoto.key}
              src={openPhoto.src}
              alt={openPhoto.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          )}
        </div>

        {photos.some(({ production }) => production) && (
          <div className="min-h-16 px-4 pt-3 text-center">
            <p className="font-semibold">{openPhoto?.production?.title}</p>
            <p className="text-soft-ink">{openPhoto?.production?.details}</p>
          </div>
        )}

        <div className="flex min-h-6 justify-center gap-6 p-3">
          {photos.length > 1 && (
            <>
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={CONTROL}>
                <ChevronLeft aria-hidden className="size-8" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className={CONTROL}>
                <ChevronRight aria-hidden className="size-8" />
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
