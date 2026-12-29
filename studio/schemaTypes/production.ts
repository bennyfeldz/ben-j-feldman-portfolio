import { VideoIcon } from "@sanity/icons/Video";
import { defineField, defineType } from "sanity";

const FORMATS = [
  "Film",
  "Short Film",
  "Student Film",
  "Stage Production",
  "TV",
  "Web Series",
  "Commercial",
  "Music Video",
];

export const production = defineType({
  name: "production",
  title: "Show or film",
  type: "document",
  icon: VideoIcon,
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "format", title: "Type", type: "string", options: { list: FORMATS } }),
    defineField({ name: "role", title: "Your role", type: "string" }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      validation: (rule) => rule.integer().min(1900).max(2100),
    }),
  ],
  orderings: [
    {
      name: "newest",
      title: "Newest first",
      by: [
        { field: "year", direction: "desc" },
        { field: "title", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "title", role: "role", format: "format", year: "year" },
    prepare: ({ title, role, format, year }) => ({ title, subtitle: [role, format, year].filter(Boolean).join(", ") }),
  },
});
