import type { SanityImageSource } from "@sanity/image-url";

import { DEFAULT_NAME, plainText, SITE_URL } from "@/lib/site";
import { urlForImage } from "@/sanity/lib/image";

const PERSON_ID = `${SITE_URL}/#person`;

type ProfileInput = {
  name?: string | null;
  jobTitle?: string | null;
  description?: string | null;
  headshot?: SanityImageSource | null;
  socialLinks?: { url?: string | null }[] | null;
};

/** Structured data that tells search engines whose site this is. */
export function profileSchema({ name, jobTitle, description, headshot, socialLinks }: ProfileInput) {
  const fullName = plainText(name) ?? DEFAULT_NAME;
  const sameAs = (socialLinks ?? []).flatMap(({ url }) => plainText(url) ?? []);

  return [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: fullName,
      url: SITE_URL,
      inLanguage: "en-US",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: fullName,
      url: SITE_URL,
      jobTitle: plainText(jobTitle),
      description: plainText(description),
      image: headshot ? urlForImage(headshot).width(1200).url() : undefined,
      sameAs: sameAs.length ? sameAs : undefined,
    },
  ];
}
