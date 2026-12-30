import { HomeIcon } from "@sanity/icons/Home";
import { defineField, defineType } from "sanity";

import { videoEmbedUrl } from "../../website/lib/video";

const videoReel = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "object",
    options: { collapsible: true },
    fields: [
      defineField({
        name: "url",
        title: "Video link",
        type: "url",
        description: "Hidden until you add a YouTube or Vimeo link.",
        validation: (rule) =>
          rule.custom((url) => !url || videoEmbedUrl(url) !== null || "Use a link to a single YouTube or Vimeo video."),
      }),
      defineField({
        name: "cover",
        title: "Cover photo",
        type: "image",
        description: "Defaults to a picture from the video.",
        options: { hotspot: true },
      }),
      defineField({ name: "heading", title: "Heading", type: "string", placeholder: title }),
    ],
  });

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  icon: HomeIcon,
  fields: [
    defineField({
      name: "name",
      title: "Your name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "headshot",
      title: "Headshot",
      type: "image",
      description: "Tall photos work best. Use the crop icon to center it on your face.",
      options: { hotspot: true },
      validation: (rule) => rule.required().warning("Your initials show here until you add a photo."),
    }),
    defineField({
      name: "tagline",
      title: "What you do",
      type: "string",
      description: "Shown in search results.",
      initialValue: "Actor and voiceover artist",
      validation: (rule) => rule.max(60).warning("Keep this short so it fits in search results."),
    }),
    defineField({
      name: "intro",
      title: "Short intro",
      type: "text",
      rows: 4,
      validation: (rule) => rule.max(320).warning("Anything longer pushes the links down the page."),
    }),
    defineField({
      name: "contactLabel",
      title: "Contact link text",
      type: "string",
      description: "Hidden until you add an email in Contact and links.",
      initialValue: "Email me",
    }),
    defineField({
      name: "resumeLabel",
      title: "Resume link text",
      type: "string",
      description: "Hidden until you upload a resume in Contact and links.",
      initialValue: "View resume",
    }),
    videoReel("demoReel", "Demo reel"),
    videoReel("voiceoverReel", "Voiceover reel"),
    defineField({
      name: "galleryLinkLabel",
      title: "Gallery link text",
      type: "string",
      placeholder: "See all photos",
    }),
  ],
  preview: {
    select: { media: "headshot" },
    prepare: ({ media }) => ({ title: "Home page", media }),
  },
});
