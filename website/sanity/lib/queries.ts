import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0]{
    _updatedAt,
    email,
    phone,
    contactHeading,
    contactIntro,
    "resumeUrl": resume.asset->url,
    socialLinks[]{_key, label, url},
    searchTitle,
    searchDescription,
    shareImage,
    otherNames,
    birthplace,
    basedIn,
    school,
    otherProfiles
  }
`);

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    _updatedAt,
    name,
    headshot,
    "headshotPreview": headshot.asset->metadata.lqip,
    tagline,
    intro,
    contactLabel,
    resumeLabel,
    demoReel{heading, url, cover},
    voiceoverReel{heading, url, cover},
    galleryLinkLabel,
    "videos": *[_type == "videos"][0]{_updatedAt, channel, heading},
    "gallery": *[_type == "gallery"][0]{
      _updatedAt,
      heading,
      photos[]{
        _key,
        alt,
        asset,
        crop,
        hotspot,
        "aspectRatio": asset->metadata.dimensions.aspectRatio,
        "preview": asset->metadata.lqip,
        production->{_id, title, role, format, company, month, year}
      }
    }
  }
`);

export const CREDITS_QUERY = defineQuery(`
  *[_type == "production" && defined(title)] | order(year desc, month desc, title asc){
    _id,
    title,
    role,
    format,
    company
  }
`);
