import Image from "next/image";
import Link from "next/link";

import type { Photo } from "@/lib/photos";

type Props = { photos: Photo[]; label: string };

const PHOTO_COUNT = 6;
const MIN_LENGTH = 10;
const SECONDS_PER_LENGTH = 9;

const aspectRatio = ({ width, height }: Photo) => width / height;

/** Repeats a short set of photos until the film is wider than the screen. */
function fillFilm(photos: Photo[]) {
  const length = photos.reduce((total, photo) => total + aspectRatio(photo), 0);
  const repeats = Math.max(1, Math.ceil(MIN_LENGTH / length));
  return { frames: Array.from({ length: repeats }, () => photos).flat(), length: length * repeats };
}

/** A length of moving film, with photos as its frames, that links to the gallery. */
export function FilmStrip({ photos, label }: Props) {
  const { frames, length } = fillFilm(photos.slice(0, PHOTO_COUNT));

  // Two identical lengths of film keep the loop seamless.
  const film = [0, 1].map((copy) => (
    <div key={copy} className="relative flex shrink-0 bg-black py-8 sm:py-12">
      <div className="absolute inset-x-0 top-2 h-4 film-holes sm:top-3 sm:h-6" />
      {frames.map((photo, index) => (
        <Image
          key={index}
          src={photo.src}
          alt=""
          width={photo.width}
          height={photo.height}
          sizes={`${Math.ceil(aspectRatio(photo) * 24)}rem`}
          className="mr-2 h-56 w-auto max-w-none rounded-sm sm:mr-3 sm:h-96"
        />
      ))}
      <div className="absolute inset-x-0 bottom-2 h-4 film-holes sm:bottom-3 sm:h-6" />
    </div>
  ));

  return (
    <Link
      href="/gallery"
      className="group relative mx-[calc(50%-50vw)] block overflow-hidden focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      <div
        style={{ animationDuration: `${length * SECONDS_PER_LENGTH}s` }}
        className="flex w-max animate-film group-hover:paused group-focus-visible:paused motion-reduce:animate-none"
      >
        {film}
      </div>
      <span className="absolute inset-x-0 inset-y-8 grid place-items-center bg-black/50 p-6 text-center font-display text-6xl leading-none text-balance text-white transition-colors group-hover:bg-black/65 sm:inset-y-12 sm:text-8xl">
        {label}
      </span>
    </Link>
  );
}
