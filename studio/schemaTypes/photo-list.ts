import { defineArrayMember, defineField } from "sanity";

import { PhotoListInput } from "../components/photo-list-input";

/** A list of photos chosen from Media, which can be dragged into order. */
export const photoList = ({ title, description }: { title: string; description: string }) =>
  defineField({
    name: "photos",
    title,
    type: "array",
    description,
    options: { layout: "grid" },
    components: { input: PhotoListInput },
    of: [
      defineArrayMember({
        name: "photo",
        title: "Photo",
        type: "image",
        options: { hotspot: true, disableNew: true },
        fields: [
          defineField({
            name: "alt",
            title: "What's in the photo",
            type: "string",
            description: "Read aloud to visitors who can't see it.",
          }),
        ],
        preview: {
          select: { media: "asset", alt: "alt" },
          prepare: ({ media, alt }) => ({ media, title: alt || "No description" }),
        },
      }),
    ],
  });
