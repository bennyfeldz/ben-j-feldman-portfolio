import Image from "next/image";
import Link from "next/link";

import { mixShows, type Photo } from "@/lib/photos";

type Props = { photos: Photo[]; label: string };

const PHOTO_COUNT = 6;
const MIN_LENGTH = 10;
const SECONDS_PER_LENGTH = 9;

const aspectRatio = ({ width, height }: Photo) => width / height;

function fillFilm(photos: Photo[]) {
  const length = photos.reduce((total, photo) => total + aspectRatio(photo), 0);
  const repeats = Math.max(1, Math.ceil(MIN_LENGTH / length));
  return { frames: Array.from({ length: repeats }, () => photos).flat(), length: length * repeats };
}

/** A length of moving film, with photos as its frames, that links to the gallery. */
export function FilmStrip({ photos, label }: Props) {
  const { frames, length } = fillFilm(mixShows(photos).slice(0, PHOTO_COUNT));

  // Two identical lengths of film keep the loop seamless.
  const film = [0, 1].map((copy) => (
    <div key={copy} className="relative flex shrink-0 bg-block py-8 sm:py-12">
      <div className="absolute inset-x-0 top-2 h-4 film-holes theme-fade sm:top-3 sm:h-6" />
      {frames.map((photo, index) => (
        <Image
          key={index}
          src={photo.src}
          alt=""
          width={photo.width}
          height={photo.height}
          sizes={`(min-width: 640px) ${Math.ceil(aspectRatio(photo) * 24)}rem, ${Math.ceil(aspectRatio(photo) * 14)}rem`}
          className="mr-2 h-56 w-auto max-w-none rounded-sm bg-steel brightness-50 transition-[filter] group-hover:brightness-35 sm:mr-3 sm:h-96"
        />
      ))}
      <div className="absolute inset-x-0 bottom-2 h-4 film-holes theme-fade sm:bottom-3 sm:h-6" />
    </div>
  ));

  return (
    <Link href="/gallery" className="group relative mx-[calc(50%-50vw)] block overflow-hidden select-none">
      <div
        style={{ animationDuration: `${length * SECONDS_PER_LENGTH}s` }}
        className="flex w-max animate-film group-hover:paused group-focus-visible:paused motion-reduce:animate-none"
      >
        {film}
      </div>
      <span className="absolute inset-x-0 inset-y-8 grid place-items-center p-6 text-center font-display text-6xl leading-none text-balance text-white sm:inset-y-12 sm:text-8xl">
        {label}
      </span>
    </Link>
  );
}
