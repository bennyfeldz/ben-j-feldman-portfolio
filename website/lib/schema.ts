import type { StegaBranded } from "next-sanity";

import type { ChannelVideo } from "@/lib/channel-videos";
import type { HomePage } from "@/lib/photos";
import { cropImage, DEFAULT_NAME, plainText, SITE_URL } from "@/lib/site";
import { channelUrl } from "@/lib/video";
import type { SITE_SETTINGS_QUERY_RESULT } from "@/sanity.types";

type Settings = SITE_SETTINGS_QUERY_RESULT | StegaBranded<SITE_SETTINGS_QUERY_RESULT>;
type Page = { type: "CollectionPage" | "ContactPage" | "ImageGallery" | "WebPage"; path: string; heading: string };

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const OCCUPATION = "Actor";
// The three shapes Google asks for: square, 4:3 and 16:9.
const PHOTO_HEIGHTS = [1200, 900, 675];

const texts = (values?: readonly (string | null | undefined)[] | null) =>
  (values ?? []).flatMap((value) => plainText(value) ?? []);

const list = (values: string[]) => (values.length > 0 ? values : undefined);

function unique(values: string[]) {
  const simplify = (value: string) => value.toLowerCase().replace(/\/$/, "");
  return [...new Map(values.toReversed().map((value) => [simplify(value), value])).values()].toReversed();
}

const handle = (url: string) => (URL.canParse(url) ? new URL(url).pathname.match(/^\/@([^/]+)/)?.[1] : undefined);

const person = (home: HomePage) => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: plainText(home?.name) ?? DEFAULT_NAME,
  url: SITE_URL,
});

/** Structured data for the home page, describing who the site is about. */
export function profileSchema(home: HomePage, settings: Settings) {
  const about = person(home);
  const headshot = home?.headshot?.asset ? home.headshot : null;
  const birthplace = plainText(settings?.birthplace);
  const basedIn = plainText(settings?.basedIn);
  const school = plainText(settings?.school);

  const profiles = unique([
    ...texts(settings?.socialLinks?.map(({ url }) => url)),
    ...texts([channelUrl(plainText(home?.videos?.channel))]),
    ...texts(settings?.otherProfiles),
  ]);
  const otherNames = unique([...texts(settings?.otherNames), ...profiles.flatMap((url) => handle(url) ?? [])]);
  const summary = [OCCUPATION, birthplace && `from ${birthplace}`, basedIn && `based in ${basedIn}`].filter(Boolean);

  return [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: about.name,
      url: SITE_URL,
      inLanguage: "en-US",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: about.name,
      isPartOf: { "@id": WEBSITE_ID },
      dateModified: [home?._updatedAt, settings?._updatedAt].filter(Boolean).sort().at(-1),
      mainEntity: { "@id": PERSON_ID },
    },
    {
      ...about,
      alternateName: list(otherNames),
      description: plainText(home?.intro),
      disambiguatingDescription: summary.length > 1 ? summary.join(" ") : undefined,
      jobTitle: OCCUPATION,
      hasOccupation: { "@type": "Occupation", name: OCCUPATION },
      image: headshot ? PHOTO_HEIGHTS.map((height) => cropImage(headshot, 1200, height)) : undefined,
      birthPlace: birthplace && { "@type": "Place", name: birthplace },
      homeLocation: basedIn && { "@type": "Place", name: basedIn },
      affiliation: school && { "@type": "CollegeOrUniversity", name: school },
      sameAs: list(profiles),
    },
  ];
}

/** Structured data tying one of the other pages to the person it's about. */
export const pageSchema = (home: HomePage, { type, path, heading }: Page) => ({
  "@type": type,
  "@id": `${SITE_URL}${path}`,
  url: `${SITE_URL}${path}`,
  name: plainText(heading) ?? heading,
  isPartOf: { "@id": WEBSITE_ID },
  about: person(home),
});

/** Structured data naming the person as the creator of each video. */
export const videoSchema = (videos: (ChannelVideo & { picture: string | null })[]) =>
  videos.flatMap(({ id, title, published, embedUrl, picture }) =>
    picture
      ? {
          "@type": "VideoObject",
          "@id": `${SITE_URL}/videos#${id}`,
          name: title,
          uploadDate: published,
          thumbnailUrl: picture,
          embedUrl: embedUrl.split("?")[0],
          sameAs: `https://www.youtube.com/watch?v=${id}`,
          creator: { "@id": PERSON_ID },
        }
      : []
  );
