import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";

import { AgencyName } from "@/components/agency-name";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { getContact } from "@/lib/contact";
import { pageSchema } from "@/lib/schema";
import { DEFAULT_NAME, DEFAULT_TAGLINE, plainText, shareImage } from "@/lib/site";
import { editTarget } from "@/sanity/lib/edit-target";
import { sanityFetch } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

const LINK = "font-semibold underline decoration-2 underline-offset-4";

export async function generateMetadata(): Promise<Metadata> {
  const [{ data: settings }, { data: home }] = await Promise.all([
    sanityFetch({ query: SITE_SETTINGS_QUERY, stega: false }),
    sanityFetch({ query: HOME_PAGE_QUERY, stega: false }),
  ]);
  const contact = getContact(settings);
  if (!contact) return {};

  const name = plainText(home?.name) ?? DEFAULT_NAME;
  const title = `${contact.heading} | ${name}`;
  const description =
    plainText(settings?.contactIntro) ?? `Contact ${name}, ${plainText(home?.tagline) ?? DEFAULT_TAGLINE}.`;
  const images = home?.headshot?.asset ? [shareImage(home.headshot, name)] : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: contact.href },
    openGraph: { type: "website", locale: "en_US", siteName: name, url: contact.href, title, description, images },
    twitter: { card: images ? "summary_large_image" : "summary" },
  };
}

export default async function ContactPage() {
  const { isEnabled: isDraftMode } = await draftMode();
  const [{ data: settings }, { data: home }] = await Promise.all([
    sanityFetch({ query: SITE_SETTINGS_QUERY }),
    sanityFetch({ query: HOME_PAGE_QUERY }),
  ]);
  const contact = getContact(settings);
  if (!contact) notFound();
  const agency = settings?.agency;

  return (
    <main className="mx-auto grid w-full max-w-7xl flex-1 content-start gap-x-20 gap-y-10 px-6 pt-6 pb-12 sm:px-10 lg:grid-cols-[2fr_3fr] lg:pt-12">
      <JsonLd schema={pageSchema(home, { type: "ContactPage", path: contact.href, heading: contact.heading })} />
      <div>
        <h1
          data-sanity={isDraftMode ? editTarget("contactHeading", "siteSettings") : undefined}
          className="font-display text-7xl leading-none text-balance sm:text-8xl"
        >
          {contact.heading}
        </h1>
        {settings?.contactIntro && (
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-pretty whitespace-pre-line">
            {settings.contactIntro}
          </p>
        )}
        <p className="mt-6 text-lg">
          <a href={`mailto:${contact.email}`} className={`${LINK} wrap-anywhere`}>
            {contact.email}
          </a>
        </p>
        {contact.phone && (
          <p className="mt-3 text-lg">
            <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={LINK}>
              {contact.phone}
            </a>
          </p>
        )}
        {agency?.name && (
          <section className="mt-10 text-lg">
            <h2 className="font-display text-4xl leading-none">Representation</h2>
            <p className="mt-4">
              <AgencyName agency={agency} className={LINK} />
            </p>
            {agency.email && (
              <p className="mt-3">
                <a href={`mailto:${plainText(agency.email)}`} className={`${LINK} wrap-anywhere`}>
                  {agency.email}
                </a>
              </p>
            )}
          </section>
        )}
      </div>
      <ContactForm email={contact.email} />
    </main>
  );
}
