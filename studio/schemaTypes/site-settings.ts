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
    {
      name: "identity",
      title: "Who you are, for Google",
      description: "Not shown on the site. Helps Google tell you apart from others with your name.",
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
      name: "agency",
      title: "Agency",
      type: "object",
      description: "Shown on the contact page and at the bottom of every page.",
      fields: [
        defineField({
          name: "name",
          title: "Name",
          type: "string",
          validation: (rule) =>
            rule.custom((name, { parent }) => {
              const agency = parent as { url?: string; email?: string } | undefined;
              return name || !(agency?.url || agency?.email) ? true : "Add a name, or the agency won't show.";
            }),
        }),
        defineField({
          name: "url",
          title: "Website",
          type: "url",
          placeholder: "https://",
          validation: (rule) => rule.uri({ scheme: ["https", "http"] }),
        }),
        defineField({
          name: "email",
          title: "Agent's email",
          type: "email",
          description: "Only on the contact page.",
        }),
      ],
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
      title: "Home page preview image",
      type: "image",
      fieldset: "search",
      description: "Defaults to your headshot, name and tagline.",
      options: { hotspot: true },
    }),
    defineField({
      name: "otherNames",
      title: "Other names you go by",
      type: "array",
      fieldset: "identity",
      description: "Nicknames and past stage names. Leave out names shared with another actor.",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "birthplace",
      title: "Birthplace",
      type: "string",
      fieldset: "identity",
      placeholder: "Denver, Colorado",
    }),
    defineField({
      name: "basedIn",
      title: "Where you're based",
      type: "string",
      fieldset: "identity",
      description: "City only.",
      placeholder: "Los Angeles, California",
    }),
    defineField({
      name: "school",
      title: "School",
      type: "string",
      fieldset: "identity",
      placeholder: "University of Southern California",
    }),
    defineField({
      name: "otherProfiles",
      title: "Other profiles",
      type: "array",
      fieldset: "identity",
      description: "Pages about you that aren't in Social links, like IMDb.",
      of: [defineArrayMember({ type: "url", validation: (rule) => rule.uri({ scheme: ["https", "http"] }) })],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Contact and links" }),
  },
});
