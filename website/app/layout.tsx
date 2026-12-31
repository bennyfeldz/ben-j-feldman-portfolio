import type { Metadata } from "next";
import { Hanken_Grotesk, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { draftMode } from "next/headers";
import { GoogleAnalytics } from "@next/third-parties/google";
import { VisualEditing } from "next-sanity/visual-editing";

import "./globals.css";

import NextTopLoader from "nextjs-toploader";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getContact } from "@/lib/contact";
import { getResume } from "@/lib/resume";
import { getSections } from "@/lib/sections";
import { DEFAULT_NAME, plainText, SITE_URL } from "@/lib/site";
import { THEME_SCRIPT } from "@/lib/theme";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

const sofia = Sofia_Sans_Extra_Condensed({ weight: "800", subsets: ["latin"], variable: "--font-sofia" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

const ANALYTICS_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export async function generateMetadata(): Promise<Metadata> {
  const { data: home } = await sanityFetch({ query: HOME_PAGE_QUERY, stega: false });
  const name = plainText(home?.name) ?? DEFAULT_NAME;

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: name, template: `%s | ${name}` },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [{ data: settings }, { data: home }] = await Promise.all([
    sanityFetch({ query: SITE_SETTINGS_QUERY }),
    sanityFetch({ query: HOME_PAGE_QUERY }),
  ]);
  const isDraftMode = (await draftMode()).isEnabled;
  const name = plainText(home?.name) ?? DEFAULT_NAME;
  const { reels, videos, gallery } = getSections(home);
  const resume = getResume(settings?.resumeUrl);
  const contact = getContact(settings);
  const links = [reels, videos, gallery, resume && { href: resume.href, heading: "Resume" }, contact]
    .filter((section) => section !== null)
    .map(({ href, heading }) => ({ href, label: plainText(heading) ?? heading }));

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sofia.variable} ${hanken.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-svh flex-col font-sans theme-fade">
        <NextTopLoader color="var(--bar)" showSpinner={false} />
        <SiteHeader name={name} links={links} />
        {children}
        <SiteFooter
          name={name}
          contactLink={contact && { href: contact.href, label: home?.contactLabel || "Email me" }}
          agency={settings?.agency}
          socialLinks={settings?.socialLinks}
        />

        <SanityLive />
        {isDraftMode && <VisualEditing />}
        {ANALYTICS_ID && !isDraftMode && <GoogleAnalytics gaId={ANALYTICS_ID} />}
      </body>
    </html>
  );
}
