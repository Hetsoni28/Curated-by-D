import { PlayIcon } from "@sanity/icons/Play";
import { defineField, defineType } from "sanity";

export const videoType = defineType({
  name: "video",
  title: "Video",
  type: "document",
  icon: PlayIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "category", type: "reference", to: [{ type: "category" }] }),
    defineField({
      name: "file",
      title: "Video file",
      type: "videoFile",
      description: "Upload the video to Sanity Assets",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "thumbnail",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
  ],
  preview: {
    select: { title: "title", category: "category.title", media: "thumbnail" },
    prepare: ({ title, category, media }) => ({ title, subtitle: category, media }),
  },
});
