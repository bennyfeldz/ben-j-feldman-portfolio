import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";

import { PageSection } from "@/components/page-section";
import { VideoPlayer } from "@/components/video-player";
import { plainText } from "@/lib/site";
import { urlForImage } from "@/sanity/lib/image";

type Props = {
  id: string;
  heading: string;
  embedUrl: string;
  cover: SanityImageSource | null;
  editTarget?: string;
};

/** A reel's heading beside its video. */
export function ReelSection({ id, heading, embedUrl, cover, editTarget }: Props) {
  return (
    <PageSection id={id} heading={heading} editTarget={editTarget}>
      <VideoPlayer title={plainText(heading) ?? heading} embedUrl={embedUrl}>
        {cover && (
          <Image
            src={urlForImage(cover).width(1600).height(900).fit("crop").url()}
            alt=""
            fill
            sizes="(min-width: 1280px) 56rem, 100vw"
            className="object-cover"
          />
        )}
      </VideoPlayer>
    </PageSection>
  );
}
