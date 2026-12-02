import { TagIcon } from "@sanity/icons/Tag";
import { defineField, defineType } from "sanity";

export const MAX_CATEGORIES = 9;

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  icon: TagIcon,
  description: `The site uses a fixed set of ${MAX_CATEGORIES} categories.`,
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({
      name: "coverImage",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineField({
      name: "order",
      type: "number",
      description: `Display position (1 to ${MAX_CATEGORIES})`,
      validation: (r) => r.integer().min(1).max(MAX_CATEGORIES),
    }),
  ],
  orderings: [
    { title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", order: "order", media: "coverImage" },
    prepare: ({ title, order, media }) => ({
      title,
      subtitle: order ? `#${order}` : "No position set",
      media,
    }),
  },
});
