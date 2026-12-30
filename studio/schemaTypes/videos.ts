import { PlayIcon } from "@sanity/icons/Play";
import { defineField, defineType } from "sanity";

import { channelUrl } from "../../website/lib/video";

export const videos = defineType({
  name: "videos",
  title: "Videos",
  type: "document",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "channel",
      title: "YouTube channel link",
      type: "url",
      description: "Shows your latest videos on their own page. Hidden until you add a link.",
      placeholder: "https://www.youtube.com/@name",
      validation: (rule) =>
        rule.custom((url) => !url || channelUrl(url) !== null || "Use a link to a YouTube channel, not a video."),
    }),
    defineField({ name: "heading", title: "Heading", type: "string", placeholder: "Videos" }),
  ],
  preview: {
    prepare: () => ({ title: "Videos" }),
  },
});
