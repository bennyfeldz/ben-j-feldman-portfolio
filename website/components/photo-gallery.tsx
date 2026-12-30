"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { flushSync } from "react-dom";

import { PhotoCaption } from "@/components/photo-caption";
import type { Photo } from "@/lib/photos";
import { withTransition } from "@/lib/view-transition";

type Props = { photos: Photo[] };

const TRANSITION_NAME = "photo";
const BATCH_SIZE = 24;
const FIRST_ROW = 4;
const PANEL_RATIO = 0.72;
const CONTROL = "grid size-12 cursor-pointer place-items-center aria-disabled:cursor-default aria-disabled:opacity-30";

function centerOn(focus: number, size: number, frame: number) {
  if (size <= frame) return "50%";
  const hidden = (focus * size - frame / 2) / (size - frame);
  return `${Math.min(Math.max(hidden, 0), 1) * 100}%`;
}

function panelPosition({ width, height, focus }: Photo) {
  const ratio = width / height;
  const x = centerOn(focus.x, Math.max(ratio, PANEL_RATIO), PANEL_RATIO);
  const y = centerOn(focus.y, Math.max(PANEL_RATIO / ratio, 1), 1);
  return `${x} ${y}`;
}

function thumbnailSizes({ width, height }: Photo, isLazy: boolean) {
  const ratio = width / height;
  // Tall photos usually share a row on phones. Browsers that know "auto" measure the space instead.
  return `${isLazy ? "auto, " : ""}(min-width: 640px) ${Math.ceil(ratio * 24)}rem, ${ratio < 1 ? 60 : 100}vw`;
}

/** Photos in rows, added as you scroll, each opening a larger view that slides between them. */
export function PhotoGallery({ photos }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const slides = useRef<HTMLUListElement>(null);
  const slidingTo = useRef<number | null>(null);
  const [shownCount, setShownCount] = useState(BATCH_SIZE);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [smallSrcs, setSmallSrcs] = useState<(string | undefined)[]>([]);
  const openPhoto = openIndex === null ? undefined : photos[openIndex];
  const hasMore = shownCount < photos.length;

  useEffect(() => {
    if (!hasMore || !end.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShownCount(shownCount + BATCH_SIZE);
      },
      { rootMargin: "1500px" }
    );
    observer.observe(end.current);
    return () => observer.disconnect();
  }, [hasMore, shownCount]);

  const thumbnail = (index: number) => list.current?.children[index]?.querySelector("img");

  const slideTo = (index: number, behavior?: ScrollBehavior) =>
    slides.current?.children[index]?.scrollIntoView({ inline: "center", block: "nearest", behavior });

  const open = async (index: number) => {
    const from = thumbnail(index);
    if (from) from.style.viewTransitionName = TRANSITION_NAME;

    await withTransition(() => {
      if (from) from.style.viewTransitionName = "";
      flushSync(() => {
        setSmallSrcs(photos.map(({ preview }, photo) => thumbnail(photo)?.currentSrc || preview));
        setOpenIndex(index);
      });
      dialog.current?.showModal();
      slideTo(index, "instant");
      strip.current?.focus({ preventScroll: true });
    });
  };

  const close = async () => {
    if (openIndex === null) return dialog.current?.close();
    let to: HTMLImageElement | null | undefined;

    await withTransition(() => {
      flushSync(() => {
        setOpenIndex(null);
        setShownCount((count) => Math.max(count, openIndex + BATCH_SIZE));
      });
      dialog.current?.close();
      to = thumbnail(openIndex);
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

  const goTo = (index: number) => {
    if (!photos[index] || index === openIndex) return;
    slidingTo.current = index;
    setOpenIndex(index);
    slideTo(index);
  };

  const step = (by: number) => {
    if (openIndex !== null) goTo(openIndex + by);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  };

  const handleSwipeStart = () => {
    slidingTo.current = null;
  };

  const handleScroll = ({ currentTarget }: React.UIEvent<HTMLElement>) => {
    if (openIndex === null || !slides.current) return;

    const middle = currentTarget.scrollLeft + currentTarget.clientWidth / 2;
    const distances = Array.from(slides.current.children as HTMLCollectionOf<HTMLElement>, (slide) =>
      Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - middle)
    );
    const nearest = distances.indexOf(Math.min(...distances));

    // Photos passed on the way to a chosen one don't count as current.
    if (slidingTo.current === null) setOpenIndex(nearest);
    else if (slidingTo.current === nearest) slidingTo.current = null;
  };

  return (
    <>
      <ul ref={list} className="flex flex-wrap gap-3 after:grow-99999 after:basis-1/2 sm:gap-4 sm:after:basis-1/3">
        {photos.slice(0, shownCount).map((photo, index) => (
          <li
            key={photo.key}
            data-sanity={photo.editTarget}
            style={{ "--ratio": photo.width / photo.height, "--tile": `tile-${photo.key}` } as React.CSSProperties}
            className="max-w-full grow-[calc(var(--ratio)*100)] basis-[calc(var(--ratio)*11rem)] data-moving:[view-transition-class:tile] data-moving:[view-transition-name:var(--tile)] sm:basis-[calc(var(--ratio)*13rem)] lg:basis-[calc(var(--ratio)*18rem)]"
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
                sizes={thumbnailSizes(photo, index >= FIRST_ROW)}
                loading={index < FIRST_ROW ? "eager" : "lazy"}
                fetchPriority={index < FIRST_ROW ? "high" : undefined}
                {...(photo.preview ? { placeholder: "blur" as const, blurDataURL: photo.preview } : {})}
                className="h-auto w-full"
              />
            </button>
          </li>
        ))}
      </ul>
      <div ref={end} />

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onCancel={handleCancel}
        onClose={handleClose}
        onKeyDown={handleKeyDown}
        className="dark m-0 h-dvh max-h-none w-screen max-w-none bg-page text-ink open:flex open:flex-col"
      >
        <div className="flex justify-end p-3 short:absolute short:right-0 short:z-10">
          <button type="button" aria-label="Close" onClick={close} className={CONTROL}>
            <X aria-hidden className="size-7" />
          </button>
        </div>

        <div className="@container-size min-h-0 flex-1 short:mt-4">
          <div
            ref={strip}
            tabIndex={-1}
            onScroll={handleScroll}
            onWheel={handleSwipeStart}
            onPointerDown={handleSwipeStart}
            className="relative flex h-full snap-x snap-mandatory [scrollbar-width:none] items-center overflow-x-auto overflow-y-hidden overscroll-x-contain outline-none motion-safe:scroll-smooth"
          >
            <ul
              ref={slides}
              style={
                {
                  "--panel-ratio": PANEL_RATIO,
                  "--open-ratio": openPhoto && openPhoto.width / openPhoto.height,
                } as React.CSSProperties
              }
              className="flex h-full w-max shrink-0 photo-strip"
            >
              {openIndex !== null &&
                photos.map((photo, index) => {
                  const isCurrent = index === openIndex;
                  const position = panelPosition(photo);

                  return (
                    <li
                      key={photo.key}
                      aria-hidden={!isCurrent}
                      className="flex w-(--slot) shrink-0 snap-center snap-always items-center justify-center"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="100vw"
                        loading={Math.abs(index - openIndex) <= 1 ? "eager" : "lazy"}
                        onClick={() => goTo(index)}
                        style={
                          {
                            "--side": Math.sign(index - openIndex),
                            "--ratio": photo.width / photo.height,
                            objectPosition: position,
                            backgroundPosition: position,
                            backgroundImage: smallSrcs[index] && `url("${smallSrcs[index]}")`,
                            viewTransitionName: isCurrent ? TRANSITION_NAME : undefined,
                          } as React.CSSProperties
                        }
                        className={`relative max-w-none shrink-0 photo-slide bg-cover object-cover transition-all duration-500 motion-reduce:transition-none ${isCurrent ? "z-10 h-[calc(var(--width)/var(--ratio))] w-(--width)" : "h-(--panel-height) w-(--panel-width) cursor-pointer opacity-35"}`}
                      />
                    </li>
                  );
                })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-x-10 gap-y-4 p-6 sm:flex-row sm:items-end sm:px-10 short:py-4">
          <PhotoCaption photos={photos} current={openPhoto} />
          {openIndex !== null && photos.length > 1 && (
            <div className="-mx-3 -mb-3 flex items-center justify-between gap-2">
              <button
                type="button"
                aria-label="Previous photo"
                aria-disabled={openIndex === 0}
                onClick={() => step(-1)}
                className={CONTROL}
              >
                <ChevronLeft aria-hidden className="size-8" />
              </button>
              <p aria-live="polite" className="min-w-20 text-center font-semibold tabular-nums">
                {openIndex + 1} of {photos.length}
              </p>
              <button
                type="button"
                aria-label="Next photo"
                aria-disabled={openIndex === photos.length - 1}
                onClick={() => step(1)}
                className={CONTROL}
              >
                <ChevronRight aria-hidden className="size-8" />
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
