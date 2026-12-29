"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { flushSync } from "react-dom";

import type { Photo } from "@/lib/photos";
import { withTransition } from "@/lib/view-transition";

type Props = { photos: Photo[] };

const TRANSITION_NAME = "photo";
const CONTROL = "grid size-12 cursor-pointer place-items-center";

/** Photos in rows, each opening a larger view. */
export function PhotoGallery({ photos }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [smallSrc, setSmallSrc] = useState<string>();
  const openPhoto = openIndex === null ? undefined : photos[openIndex];

  const thumbnail = (index: number) => list.current?.children[index]?.querySelector("img");

  // The small photo stands in until the large one loads.
  const show = (index: number) => {
    setSmallSrc(thumbnail(index)?.currentSrc);
    setOpenIndex(index);
  };

  const open = async (index: number) => {
    const from = thumbnail(index);
    if (from) from.style.viewTransitionName = TRANSITION_NAME;

    await withTransition(() => {
      if (from) from.style.viewTransitionName = "";
      flushSync(() => show(index));
      dialog.current?.showModal();
    });
  };

  const close = async () => {
    const to = openIndex === null ? undefined : thumbnail(openIndex);

    await withTransition(() => {
      flushSync(() => setOpenIndex(null));
      dialog.current?.close();
      if (!to) return;
      to.style.viewTransitionName = TRANSITION_NAME;
      to.scrollIntoView({ block: "nearest", behavior: "instant" });
      to.closest("button")?.focus({ preventScroll: true });
    });
    if (to) to.style.viewTransitionName = "";
  };

  const handleCancel = (event: React.SyntheticEvent) => {
    event.preventDefault();
    void close();
  };

  // The close event can arrive after another photo has already opened.
  const handleClose = () => {
    if (!dialog.current?.open) setOpenIndex(null);
  };

  const step = (by: number) => {
    if (openIndex !== null) show((openIndex + by + photos.length) % photos.length);
  };

  const handleKeyDown = ({ key }: React.KeyboardEvent) => {
    if (key === "ArrowLeft") step(-1);
    if (key === "ArrowRight") step(1);
  };

  return (
    <>
      <ul ref={list} className="flex flex-wrap gap-3 after:grow-99999 sm:gap-4">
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
        onCancel={handleCancel}
        onClose={handleClose}
        onKeyDown={handleKeyDown}
        className="dark m-0 h-dvh max-h-none w-screen max-w-none bg-page text-ink open:flex open:flex-col"
      >
        <div className="flex items-center justify-between p-3">
          <p aria-live="polite" className="pl-3 font-semibold">
            {openIndex !== null && `${openIndex + 1} of ${photos.length}`}
          </p>
          <button type="button" aria-label="Close" onClick={close} className={CONTROL}>
            <X aria-hidden className="size-7" />
          </button>
        </div>

        <div className="@container-size mx-4 grid min-h-0 flex-1 place-items-center">
          {openPhoto && (
            <Image
              key={openPhoto.key}
              src={openPhoto.src}
              alt={openPhoto.alt}
              width={openPhoto.width}
              height={openPhoto.height}
              sizes="100vw"
              loading="eager"
              style={
                {
                  "--ratio": openPhoto.width / openPhoto.height,
                  backgroundImage: smallSrc && `url("${smallSrc}")`,
                  viewTransitionName: TRANSITION_NAME,
                } as React.CSSProperties
              }
              className="h-auto w-[min(100cqw,100cqh*var(--ratio))] bg-cover"
            />
          )}
        </div>

        {photos.some(({ production }) => production) && (
          <div className="min-h-21 px-4 pt-3 text-center">
            <p className="font-semibold">{openPhoto?.production?.title}</p>
            {openPhoto?.production?.details.map((line) => (
              <p key={line} className="text-soft-ink">
                {line}
              </p>
            ))}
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
