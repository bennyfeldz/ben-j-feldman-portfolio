import type { Photo } from "@/lib/photos";

type Props = { photos: Photo[]; current?: Photo };

/** The show or film a photo is from. */
export function PhotoCaption({ photos, current }: Props) {
  const productions = new Map(photos.flatMap(({ production }) => (production ? [[production.id, production]] : [])));

  // Every caption shares one space, so the photo above never moves.
  return (
    <div className="grid flex-1">
      {[...productions.values()].map(({ id, title, details }) => {
        const isCurrent = id === current?.production?.id;

        return (
          <div
            key={id}
            aria-hidden={!isCurrent}
            className={`col-start-1 row-start-1 transition-opacity duration-300 ${isCurrent ? "" : "opacity-0"}`}
          >
            <p className="font-display text-3xl leading-none text-balance sm:text-4xl short:text-3xl">{title}</p>
            <div className="mt-2 sm:text-lg short:flex short:gap-x-6 short:text-base">
              {details.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
