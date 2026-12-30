import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Image from "next/image";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { VideoPlayer } from "@/components/video-player";
import { getChannelVideos } from "@/lib/channel-videos";
import { pageSchema, videoSchema } from "@/lib/schema";
import { getSections } from "@/lib/sections";
import { DEFAULT_NAME, plainText, shareImage } from "@/lib/site";
import { FILL_LINK } from "@/lib/styles";
import { videoStill } from "@/lib/video-still";
import { editTarget } from "@/sanity/lib/edit-target";
import { sanityFetch } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY } from "@/sanity/lib/queries";

const VIDEO_COUNT = 7;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "America/Los_Angeles" });

export async function generateMetadata(): Promise<Metadata> {
  const { data: home } = await sanityFetch({ query: HOME_PAGE_QUERY, stega: false });
  const { videos } = getSections(home);
  if (!videos) return {};

  const name = plainText(home?.name) ?? DEFAULT_NAME;
  const title = `${videos.heading} | ${name}`;
  const description = `The latest YouTube videos from ${name}.`;
  const images = home?.headshot?.asset ? [shareImage(home.headshot, name)] : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: videos.href },
    openGraph: { type: "website", locale: "en_US", siteName: name, url: videos.href, title, description, images },
    twitter: { card: images ? "summary_large_image" : "summary" },
  };
}

export default async function VideosPage() {
  const { isEnabled: isDraftMode } = await draftMode();
  const { data: home } = await sanityFetch({ query: HOME_PAGE_QUERY });
  const { videos: section } = getSections(home);
  if (!section) notFound();

  const latest = (await getChannelVideos(section.channel)).slice(0, VIDEO_COUNT);
  const videos = await Promise.all(
    latest.map(async (video) => ({ ...video, picture: await videoStill(video.embedUrl) }))
  );

  return (
    <main
      data-sanity={isDraftMode ? editTarget("channel", "videos") : undefined}
      className="mx-auto w-full max-w-7xl flex-1 px-6 pt-6 pb-12 sm:px-10"
    >
      <JsonLd
        schema={[
          pageSchema(home, { type: "CollectionPage", path: section.href, heading: section.heading }),
          ...videoSchema(videos),
        ]}
      />
      <h1 className="mb-8 font-display text-7xl leading-none text-balance sm:text-8xl lg:mb-12">{section.heading}</h1>
      {videos.length > 0 && (
        <ul className="mb-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mb-14 lg:grid-cols-3">
          {videos.map(({ id, title, published, embedUrl, picture }, index) => (
            <li
              key={id}
              className="group/video grid content-start gap-3 first:col-span-full lg:first:grid-cols-[2fr_1fr] lg:first:items-end lg:first:gap-8"
            >
              <VideoPlayer title={title} embedUrl={embedUrl}>
                {picture && (
                  <Image
                    src={picture}
                    alt=""
                    fill
                    preload={index === 0}
                    sizes={
                      index === 0
                        ? "(min-width: 1024px) 50rem, 100vw"
                        : "(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                    }
                    className="object-cover"
                  />
                )}
              </VideoPlayer>
              <div>
                {index === 0 && (
                  <time dateTime={published} className="mb-2 block text-lg">
                    {DATE_FORMAT.format(new Date(published))}
                  </time>
                )}
                <h2 className="text-lg leading-snug font-semibold text-pretty group-first/video:font-display group-first/video:text-4xl group-first/video:leading-none sm:group-first/video:text-5xl">
                  <a
                    href={`https://www.youtube.com/watch?v=${id}`}
                    target="_blank"
                    rel="noopener"
                    className="decoration-2 underline-offset-4 hover:underline"
                  >
                    {title}
                  </a>
                </h2>
              </div>
            </li>
          ))}
        </ul>
      )}
      <a
        href={section.channel}
        target="_blank"
        rel="me noopener"
        className={`${FILL_LINK} mx-auto block w-fit text-center max-sm:w-full`}
      >
        {videos.length > 0 ? "See more on YouTube" : "Watch on YouTube"}
      </a>
    </main>
  );
}
