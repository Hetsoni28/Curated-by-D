import { ImagesIcon } from "@sanity/icons/Images";
import { defineArrayMember, defineField, defineType } from "sanity";

/** A photography album. Drag many images into "Photos" at once. */
export const galleryType = defineType({
  name: "gallery",
  title: "Photography Gallery",
  type: "document",
  icon: ImagesIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "category", type: "reference", to: [{ type: "category" }] }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({
      name: "photos",
      type: "array",
      options: { layout: "grid" },
      validation: (r) => r.min(1),
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            { name: "alt", type: "string", title: "Alt text" },
            { name: "caption", type: "string" },
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title", photos: "photos", media: "photos.0" },
    prepare: ({ title, photos, media }) => ({
      title,
      subtitle: `${photos ? Object.keys(photos).length : 0} photos`,
      media,
    }),
  },
});
