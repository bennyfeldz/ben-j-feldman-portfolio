import { ImagesIcon } from "@sanity/icons/Images";
import { defineArrayMember, defineField, defineType } from "sanity";

export const gallery = defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",
  icon: ImagesIcon,
  fields: [
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      description: "Hidden until you add some. The first six also show on the home page.",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          name: "photo",
          title: "Photo",
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "production",
              title: "Show or film",
              type: "reference",
              to: [{ type: "production" }],
            }),
            defineField({
              name: "alt",
              title: "What's in the photo",
              type: "string",
              description: "Read aloud to visitors who can't see it.",
            }),
          ],
          preview: {
            select: { media: "asset", title: "production.title" },
            prepare: ({ media, title }) => ({ media, title: title || "No show or film" }),
          },
        }),
      ],
    }),
    defineField({ name: "heading", title: "Heading", type: "string", placeholder: "Gallery" }),
  ],
  preview: {
    select: { media: "photos.0.asset" },
    prepare: ({ media }) => ({ title: "Gallery", media }),
  },
});
