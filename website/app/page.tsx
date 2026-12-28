import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Image from "next/image";
import { createDataAttribute } from "next-sanity";

import { Headshot } from "@/components/headshot";
import { JsonLd } from "@/components/json-ld";
import { ReelSection } from "@/components/reel-section";
import { VideoPlayer } from "@/components/video-player";
import { getReels } from "@/lib/reels";
import { profileSchema } from "@/lib/schema";
import { DEFAULT_NAME, DEFAULT_TAGLINE, plainText, shareImage } from "@/lib/site";
import { dataset, projectId, studioUrl } from "@/sanity/env";
import { urlForImage } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const [{ data: settings }, { data: home }] = await Promise.all([
    sanityFetch({ query: SITE_SETTINGS_QUERY, stega: false }),
    sanityFetch({ query: HOME_PAGE_QUERY, stega: false }),
  ]);

  const name = plainText(home?.name) ?? DEFAULT_NAME;
  const fallbackTitle = `${name} | ${plainText(home?.tagline) ?? DEFAULT_TAGLINE}`;
  const title = plainText(settings?.searchTitle) ?? fallbackTitle;
  const description = plainText(settings?.searchDescription) ?? plainText(home?.intro);
  const photo = settings?.shareImage?.asset ? settings.shareImage : home?.headshot;
  const images = photo?.asset ? [shareImage(photo, name)] : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    openGraph: { type: "website", locale: "en_US", siteName: name, url: "/", title, description, images },
    twitter: { card: images ? "summary_large_image" : "summary" },
  };
}

const BUTTON =
  "inline-flex min-h-12 items-center justify-center border-2 px-7 py-2 text-lg font-semibold transition-colors";
const PRIMARY = "border-action bg-action text-on-action hover:border-action-hover hover:bg-action-hover";
const SECONDARY = "border-ink text-ink hover:bg-ink hover:text-page";

/** Marks a field as click-to-edit in the Studio preview. */
const editTarget = (path: string) =>
  createDataAttribute({
    baseUrl: studioUrl,
    projectId,
    dataset,
    id: "homePage",
    type: "homePage",
    path,
  }).toString();

export default async function Home() {
  const { isEnabled: isDraftMode } = await draftMode();
  const [{ data: settings }, { data: home }] = await Promise.all([
    sanityFetch({ query: SITE_SETTINGS_QUERY }),
    sanityFetch({ query: HOME_PAGE_QUERY }),
  ]);

  const name = home?.name || DEFAULT_NAME;
  const tagline = home?.tagline || DEFAULT_TAGLINE;
  const headshot = home?.headshot?.asset ? home.headshot : null;
  const email = plainText(settings?.email);
  const resumeUrl = plainText(settings?.resumeUrl);
  const { demo, voiceover } = getReels(home);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-6 sm:px-10">
      <JsonLd
        schema={profileSchema({
          name,
          jobTitle: tagline,
          description: home?.intro,
          headshot,
          socialLinks: settings?.socialLinks,
        })}
      />

      <div className="grid flex-1 items-center gap-x-20 gap-y-14 lg:grid-cols-[auto_minmax(0,1fr)] xl:gap-x-28">
        <Headshot
          editTarget={isDraftMode ? editTarget("headshot") : undefined}
          image={headshot}
          preview={home?.headshotPreview}
          name={plainText(name) ?? DEFAULT_NAME}
        />

        <div>
          <h1
            data-sanity={isDraftMode && !home?.name ? editTarget("name") : undefined}
            className="font-display text-6xl leading-[0.95] tracking-tight text-balance sm:text-7xl xl:text-8xl"
          >
            {name}
          </h1>
          <p className="mt-6 text-2xl text-soft-ink sm:text-3xl">{tagline}</p>
          {home?.intro && (
            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-pretty whitespace-pre-line">{home.intro}</p>
          )}

          {(email || resumeUrl) && (
            <div className="mt-10 flex flex-wrap gap-4">
              {email && (
                <a href={`mailto:${email}`} className={`${BUTTON} ${PRIMARY}`}>
                  {home?.contactLabel || "Email me"}
                </a>
              )}
              {resumeUrl && (
                <a href={resumeUrl} target="_blank" rel="noopener" className={`${BUTTON} ${SECONDARY}`}>
                  {home?.resumeLabel || "View resume"}
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {(demo || voiceover) && (
        <div className="mt-20 mb-12 grid gap-20 lg:gap-28">
          {demo && (
            <ReelSection
              id={demo.id}
              heading={demo.heading}
              editTarget={isDraftMode ? editTarget("demoReel") : undefined}
            >
              <VideoPlayer title={plainText(demo.heading) ?? demo.heading} embedUrl={demo.embedUrl}>
                {demo.cover && (
                  <Image
                    src={urlForImage(demo.cover).width(1600).height(900).fit("crop").url()}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 56rem, 100vw"
                    className="object-cover"
                  />
                )}
              </VideoPlayer>
            </ReelSection>
          )}
          {voiceover && (
            <ReelSection
              id={voiceover.id}
              heading={voiceover.heading}
              editTarget={isDraftMode ? editTarget("voiceoverReel") : undefined}
            >
              <audio
                src={voiceover.audioUrl}
                controls
                preload="metadata"
                aria-labelledby={`${voiceover.id}-heading`}
                className="w-full"
              />
            </ReelSection>
          )}
        </div>
      )}
    </main>
  );
}
