import { VideoIcon } from "@sanity/icons/Video";
import { defineField, defineType, type SortOrderingItem } from "sanity";

import { monthAndYear, MONTHS } from "../../website/lib/months";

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

/** Sorts shows and films with the latest at the top. */
export const NEWEST_FIRST: SortOrderingItem[] = [
  { field: "year", direction: "desc" },
  { field: "month", direction: "desc" },
  { field: "title", direction: "asc" },
];

export const production = defineType({
  name: "production",
  title: "Show or film",
  type: "document",
  icon: VideoIcon,
  fieldsets: [{ name: "date", title: "Date", options: { columns: 2 } }],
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
      name: "company",
      title: "Location",
      type: "string",
      description: "The theatre company, school or program.",
    }),
    defineField({
      name: "month",
      title: "Month",
      type: "number",
      fieldset: "date",
      options: { list: MONTHS.map((title, index) => ({ title, value: index + 1 })) },
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      fieldset: "date",
      validation: (rule) => rule.integer().min(1900).max(2100),
    }),
  ],
  orderings: [
    {
      name: "newest",
      title: "Newest first",
      by: NEWEST_FIRST,
    },
  ],
  preview: {
    select: { title: "title", role: "role", format: "format", month: "month", year: "year" },
    prepare: ({ title, role, format, month, year }) => ({
      title,
      subtitle: [role, format, monthAndYear(month, year)].filter(Boolean).join(", "),
    }),
  },
});
