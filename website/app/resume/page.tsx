import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";

import { Credits } from "@/components/credits";
import { JsonLd } from "@/components/json-ld";
import { PdfViewer } from "@/components/pdf-viewer";
import { getResume } from "@/lib/resume";
import { pageSchema } from "@/lib/schema";
import { DEFAULT_NAME, listTitles, plainText } from "@/lib/site";
import { FILL_LINK } from "@/lib/styles";
import { editTarget } from "@/sanity/lib/edit-target";
import { sanityFetch } from "@/sanity/lib/live";
import { CREDITS_QUERY, HOME_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const [{ data: settings }, { data: home }, { data: credits }] = await Promise.all([
    sanityFetch({ query: SITE_SETTINGS_QUERY, stega: false }),
    sanityFetch({ query: HOME_PAGE_QUERY, stega: false }),
    sanityFetch({ query: CREDITS_QUERY, stega: false }),
  ]);
  if (!getResume(settings?.resumeUrl)) return {};

  const name = plainText(home?.name) ?? DEFAULT_NAME;
  const title = `Resume | ${name}`;
  const shows = listTitles(credits);
  const description = shows ? `Acting resume of ${name}, with roles in ${shows}.` : `Acting resume of ${name}.`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/resume" },
    openGraph: { type: "website", locale: "en_US", siteName: name, url: "/resume", title, description },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ResumePage() {
  const { isEnabled: isDraftMode } = await draftMode();
  const [{ data: settings }, { data: home }, { data: credits }] = await Promise.all([
    sanityFetch({ query: SITE_SETTINGS_QUERY }),
    sanityFetch({ query: HOME_PAGE_QUERY }),
    sanityFetch({ query: CREDITS_QUERY }),
  ]);
  const resume = getResume(settings?.resumeUrl);
  if (!resume) notFound();

  return (
    <main
      data-sanity={isDraftMode ? editTarget("resume", "siteSettings") : undefined}
      className="mx-auto w-full max-w-5xl flex-1 px-6 pt-6 pb-12 sm:px-10"
    >
      <JsonLd schema={pageSchema(home, { type: "WebPage", path: resume.href, heading: "Resume" })} />
      <div className="mb-8 flex flex-wrap items-center justify-between gap-6 lg:mb-12">
        <h1 className="font-display text-7xl leading-none sm:text-8xl">Resume</h1>
        <a
          href={resume.downloadUrl}
          className="inline-flex min-h-12 items-center gap-3 border-2 border-sky bg-sky px-6 py-2 text-lg font-semibold text-on-block transition-colors select-none hover:border-ink hover:bg-ink hover:text-page"
        >
          <Download aria-hidden className="size-5" />
          Download PDF
        </a>
      </div>
      <Credits credits={credits} />
      <PdfViewer src={resume.src} />
      <a
        href={resume.downloadUrl}
        className={`${FILL_LINK} mx-auto mt-10 block w-fit text-center max-sm:w-full lg:mt-14`}
      >
        Download PDF
      </a>
    </main>
  );
}
