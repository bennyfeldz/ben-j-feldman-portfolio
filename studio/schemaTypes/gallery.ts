import { ImagesIcon } from "@sanity/icons/Images";
import { defineField, defineType } from "sanity";

import { photoList } from "./photo-list";

export const gallery = defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",
  icon: ImagesIcon,
  fields: [
    photoList({
      title: "Other photos",
      description: "For photos that aren't from a show or film. Add the rest under Shows and films.",
    }),
    defineField({ name: "heading", title: "Heading", type: "string", placeholder: "Gallery" }),
  ],
  preview: {
    select: { media: "photos.0.asset" },
    prepare: ({ media }) => ({ title: "Gallery", media }),
  },
});
