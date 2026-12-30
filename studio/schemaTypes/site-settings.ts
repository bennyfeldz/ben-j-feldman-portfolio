import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Contact and links",
  type: "document",
  icon: CogIcon,
  fieldsets: [
    {
      name: "search",
      title: "Google and link previews",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({
      name: "email",
      title: "Email",
      type: "email",
      description: "Contact page messages go here.",
    }),
    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
      description: "Anyone can see this on the contact page.",
    }),
    defineField({
      name: "contactHeading",
      title: "Contact page heading",
      type: "string",
      placeholder: "Contact",
    }),
    defineField({
      name: "contactIntro",
      title: "Contact page intro",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "resume",
      title: "Resume",
      type: "file",
      description: "PDF only. It's public, so leave out your home address.",
      options: { accept: "application/pdf" },
    }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [
        defineArrayMember({
          name: "socialLink",
          title: "Link",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Site",
              type: "string",
              placeholder: "Instagram",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              title: "Link",
              type: "url",
              placeholder: "https://",
              validation: (rule) => rule.required().uri({ scheme: ["https", "http"] }),
            }),
          ],
          preview: { select: { title: "label", subtitle: "url" } },
        }),
      ],
    }),
    defineField({
      name: "searchTitle",
      title: "Title",
      type: "string",
      fieldset: "search",
      description: "Defaults to your name and what you do.",
      validation: (rule) => rule.max(60).warning("Google cuts off titles longer than 60 characters."),
    }),
    defineField({
      name: "searchDescription",
      title: "Description",
      type: "text",
      rows: 3,
      fieldset: "search",
      description: "Defaults to your short intro.",
      validation: (rule) => rule.max(160).warning("Google cuts off descriptions longer than 160 characters."),
    }),
    defineField({
      name: "shareImage",
      title: "Preview photo",
      type: "image",
      fieldset: "search",
      description: "Defaults to your headshot.",
      options: { hotspot: true },
    }),
  ],
  preview: {
    prepare: () => ({ title: "Contact and links" }),
  },
});
