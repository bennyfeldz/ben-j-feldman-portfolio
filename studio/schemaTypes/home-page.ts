import { HomeIcon } from "@sanity/icons/Home";
import { defineField, defineType } from "sanity";

import { videoEmbedUrl } from "../../website/lib/video";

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
      initialValue: "Actor and voiceover artist",
      validation: (rule) => rule.max(60).warning("Keep this short so it fits on one or two lines."),
    }),
    defineField({
      name: "intro",
      title: "Short intro",
      type: "text",
      rows: 4,
      validation: (rule) => rule.max(320).warning("Anything longer pushes the buttons down the page."),
    }),
    defineField({
      name: "contactLabel",
      title: "Email button text",
      type: "string",
      description: "Hidden until you add an email in Contact and links.",
      initialValue: "Email me",
    }),
    defineField({
      name: "resumeLabel",
      title: "Resume button text",
      type: "string",
      description: "Hidden until you upload a resume in Contact and links.",
      initialValue: "View resume",
    }),
    defineField({
      name: "demoReel",
      title: "Demo reel",
      type: "object",
      options: { collapsible: true },
      fields: [
        defineField({
          name: "url",
          title: "Video link",
          type: "url",
          description: "Hidden until you add a YouTube or Vimeo link.",
          validation: (rule) =>
            rule.custom(
              (url) => !url || videoEmbedUrl(url) !== null || "Use a link to a single YouTube or Vimeo video."
            ),
        }),
        defineField({
          name: "cover",
          title: "Cover photo",
          type: "image",
          description: "Defaults to a solid color.",
          options: { hotspot: true },
        }),
        defineField({ name: "heading", title: "Heading", type: "string", placeholder: "Demo reel" }),
      ],
    }),
    defineField({
      name: "voiceoverReel",
      title: "Voiceover reel",
      type: "object",
      options: { collapsible: true },
      fields: [
        defineField({
          name: "audio",
          title: "Audio file",
          type: "file",
          description: "Hidden until you add one. MP3 works best.",
          options: { accept: "audio/*" },
        }),
        defineField({ name: "heading", title: "Heading", type: "string", placeholder: "Voiceover reel" }),
      ],
    }),
  ],
  preview: {
    select: { media: "headshot" },
    prepare: ({ media }) => ({ title: "Home page", media }),
  },
});
