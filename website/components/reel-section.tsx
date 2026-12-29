import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";

import { VideoPlayer } from "@/components/video-player";
import { plainText } from "@/lib/site";
import { videoStill } from "@/lib/video-still";
import { urlForImage } from "@/sanity/lib/image";

type Props = {
  id: string;
  heading: string;
  embedUrl: string;
  cover: SanityImageSource | null;
  editTarget?: string;
  isFlipped?: boolean;
};

/** A reel, shown as a picture with its title until it's played. */
export async function ReelSection({ id, heading, embedUrl, cover, editTarget, isFlipped }: Props) {
  const title = plainText(heading) ?? heading;
  const picture = cover ? urlForImage(cover).width(1600).height(900).fit("crop").url() : await videoStill(embedUrl);

  return (
    <section id={id} aria-labelledby={`${id}-heading`} data-sanity={editTarget}>
      <h2 id={`${id}-heading`} className="sr-only">
        {title}
      </h2>
      <VideoPlayer title={title} label={heading} embedUrl={embedUrl} isFlipped={isFlipped}>
        {picture && (
          <Image src={picture} alt="" fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
        )}
      </VideoPlayer>
    </section>
  );
}
