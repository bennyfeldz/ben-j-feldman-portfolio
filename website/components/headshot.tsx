import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";

import { initials } from "@/lib/site";
import { urlForImage } from "@/sanity/lib/image";

type Props = { image: SanityImageSource | null; preview?: string | null; name: string; editTarget?: string };

const WIDTH = 1200;
const HEIGHT = 1500;

/** The headshot, cut into a puddle shape with a blue one behind it. Shows initials until a photo is uploaded. */
export function Headshot({ image, preview, name, editTarget }: Props) {
  return (
    <div
      data-sanity={editTarget}
      className="relative mr-4 mb-4 aspect-4/5 w-[calc(100%-1rem)] max-w-md sm:mr-7 sm:mb-7 lg:w-[min(28rem,38vw,calc((100svh-17rem)*0.8))] lg:min-w-72"
    >
      <div className="absolute inset-0 translate-x-3 translate-y-4 rotate-180 bg-block puddle sm:translate-x-5 sm:translate-y-6" />
      {image ? (
        <Image
          src={urlForImage(image).width(WIDTH).height(HEIGHT).fit("crop").url()}
          alt={`Headshot of ${name}`}
          width={WIDTH}
          height={HEIGHT}
          sizes="(min-width: 500px) 28rem, 90vw"
          preload
          {...(preview ? { placeholder: "blur" as const, blurDataURL: preview } : {})}
          className="relative size-full puddle object-cover"
        />
      ) : (
        <div aria-hidden className="relative grid size-full place-items-center bg-steel puddle text-white">
          <span className="font-display text-9xl">{initials(name)}</span>
        </div>
      )}
    </div>
  );
}
