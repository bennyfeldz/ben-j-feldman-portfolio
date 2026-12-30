import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";

import { initials } from "@/lib/site";
import { urlForImage } from "@/sanity/lib/image";

type Props = { image: SanityImageSource | null; preview?: string | null; name: string; editTarget?: string };

const WIDTH = 1200;
const HEIGHT = 1500;

/** The 8×10 headshot with a strip of blue film behind it. Shows initials until a photo is uploaded. */
export function Headshot({ image, preview, name, editTarget }: Props) {
  return (
    <div
      data-sanity={editTarget}
      className="relative mr-9 mb-5 aspect-square max-h-[45svh] min-h-56 sm:mr-13 sm:mb-7 sm:aspect-4/5 sm:max-h-none sm:w-[min(28rem,38vw,calc((100svh-17rem)*0.8))] sm:min-w-56"
    >
      <div className="absolute top-5 -right-9 -bottom-5 left-5 bg-block sm:top-7 sm:-right-13 sm:-bottom-7 sm:left-7">
        <div className="absolute inset-y-1 right-2.5 w-4 film-holes-down theme-fade sm:right-3.5 sm:w-6" />
      </div>
      {image ? (
        <Image
          src={urlForImage(image).width(WIDTH).height(HEIGHT).fit("crop").url()}
          alt={`Headshot of ${name}`}
          width={WIDTH}
          height={HEIGHT}
          sizes="(min-width: 640px) min(28rem, 38vw), 90vw"
          preload
          fetchPriority="high"
          {...(preview ? { placeholder: "blur" as const, blurDataURL: preview } : {})}
          className="relative size-full object-cover object-top"
        />
      ) : (
        <div aria-hidden className="relative grid size-full place-items-center bg-steel text-white">
          <span className="font-display text-9xl">{initials(name)}</span>
        </div>
      )}
    </div>
  );
}
