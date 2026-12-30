import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Link from "next/link";

import { FilmStrip } from "@/components/film-strip";
import { Headshot } from "@/components/headshot";
import { JsonLd } from "@/components/json-ld";
import { PageSection } from "@/components/page-section";
import { PosterName } from "@/components/poster-name";
import { ReelSection } from "@/components/reel-section";
import { getResume } from "@/lib/resume";
import { profileSchema } from "@/lib/schema";
import { getSections } from "@/lib/sections";
import { DEFAULT_NAME, DEFAULT_TAGLINE, plainText, shareImage } from "@/lib/site";
import { editTarget } from "@/sanity/lib/edit-target";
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

const LINK =
  "relative isolate px-2 py-1.5 text-lg font-semibold sm:text-xl transition-colors duration-300 before:absolute before:inset-x-0 before:bottom-0 before:-z-10 before:h-[3px] before:bg-(--bar) before:transition-[height,background-color] before:duration-300 hover:text-on-block hover:before:h-full hover:before:bg-block focus-visible:text-on-block focus-visible:before:h-full focus-visible:before:bg-block motion-reduce:before:transition-none";

export default async function Home() {
  const { isEnabled: isDraftMode } = await draftMode();
  const [{ data: settings }, { data: home }] = await Promise.all([
    sanityFetch({ query: SITE_SETTINGS_QUERY }),
    sanityFetch({ query: HOME_PAGE_QUERY }),
  ]);

  const name = home?.name || DEFAULT_NAME;
  const headshot = home?.headshot?.asset ? home.headshot : null;
  const email = plainText(settings?.email);
  const resume = getResume(settings?.resumeUrl);
  const { demo, voiceover, gallery } = getSections(home);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-6 sm:px-10">
      <JsonLd
        schema={profileSchema({
          name,
          jobTitle: home?.tagline || DEFAULT_TAGLINE,
          description: home?.intro,
          headshot,
          socialLinks: settings?.socialLinks,
        })}
      />

      <div className="grid flex-1 items-center gap-x-8 gap-y-8 sm:grid-cols-[auto_minmax(0,1fr)] md:gap-x-12 lg:gap-x-20 xl:gap-x-28">
        <Headshot
          editTarget={isDraftMode ? editTarget("headshot") : undefined}
          image={headshot}
          preview={home?.headshotPreview}
          name={plainText(name) ?? DEFAULT_NAME}
        />

        <div>
          <PosterName name={name} editTarget={isDraftMode && !home?.name ? editTarget("name") : undefined} />
          {home?.intro && (
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-pretty whitespace-pre-line lg:mt-8">
              {home.intro}
            </p>
          )}

          {(email || resume) && (
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 max-sm:text-center max-sm:*:flex-1 sm:-ml-2">
              {email && (
                <a href={`mailto:${email}`} className={LINK}>
                  {home?.contactLabel || "Email me"}
                </a>
              )}
              {resume && (
                <Link href={resume.href} className={LINK}>
                  {home?.resumeLabel || "View resume"}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      {(demo || voiceover || gallery) && (
        <div className="mt-20 mb-12 grid gap-20 lg:gap-28">
          {(demo || voiceover) && (
            <div id="reels" className={`grid gap-6 ${demo && voiceover ? "lg:grid-cols-2" : ""}`}>
              {demo && <ReelSection {...demo} editTarget={isDraftMode ? editTarget("demoReel") : undefined} />}
              {voiceover && (
                <ReelSection
                  {...voiceover}
                  isFlipped
                  editTarget={isDraftMode ? editTarget("voiceoverReel") : undefined}
                />
              )}
            </div>
          )}
          {gallery && (
            <PageSection
              id={gallery.id}
              heading={gallery.heading}
              editTarget={isDraftMode ? editTarget("photos", "gallery") : undefined}
            >
              <FilmStrip photos={gallery.photos} label={gallery.linkLabel} />
            </PageSection>
          )}
        </div>
      )}
    </main>
  );
}
