import { ProjectsIcon } from "@sanity/icons/Projects";
import { defineArrayMember, defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Completed Project",
  type: "document",
  icon: ProjectsIcon,
  groups: [
    { name: "overview", title: "Overview", default: true },
    { name: "film", title: "Video" },
    { name: "details", title: "Details" },
    { name: "media", title: "Gallery" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "overview",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "overview",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "categories",
      type: "array",
      group: "overview",
      description: "The first category is used as the main label",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
      validation: (r) => r.required().min(1).unique(),
    }),
    defineField({
      name: "featured",
      type: "boolean",
      group: "overview",
      description: "Show on the homepage and at the top of Our Work",
      initialValue: false,
    }),
    defineField({
      name: "coverImage",
      title: "Cover image (thumbnail)",
      type: "image",
      group: "overview",
      description: "Shown in the project grid and before the video plays",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
      validation: (r) => r.required(),
    }),
    defineField({ name: "summary", type: "text", rows: 3, group: "overview" }),

    defineField({
      name: "video",
      title: "Main video",
      type: "file",
      group: "film",
      description: "MP4 (H.264). Aim for 1–3 minutes.",
      options: { accept: "video/mp4,video/quicktime,video/webm" },
    }),
    defineField({
      name: "orientation",
      type: "string",
      group: "film",
      options: {
        list: [
          { title: "Landscape (16:9)", value: "landscape" },
          { title: "Portrait (9:16), reels", value: "portrait" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "landscape",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "duration",
      title: "Video duration",
      type: "string",
      group: "film",
      description: "e.g. \"1:45\" or \"1–2 min\"",
    }),
    defineField({
      name: "videos",
      title: "More videos",
      type: "array",
      group: "film",
      of: [defineArrayMember({ type: "reference", to: [{ type: "video" }] })],
    }),

    defineField({ name: "client", type: "string", group: "details" }),
    defineField({
      name: "requirement",
      type: "string",
      group: "details",
      description: "What the client asked for, e.g. \"New car delivery highlight\"",
    }),
    defineField({
      name: "role",
      title: "My role",
      type: "string",
      group: "details",
      description: "e.g. \"Shooting + Editing\"",
    }),
    defineField({
      name: "equipment",
      type: "array",
      group: "details",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "deliverable",
      title: "Final delivery",
      type: "string",
      group: "details",
      description: "e.g. \"Cinematic Instagram Reel\"",
    }),
    defineField({ name: "location", type: "string", group: "details" }),
    defineField({ name: "completedAt", title: "Completion date", type: "date", group: "details" }),
    defineField({ name: "description", type: "blockContent", group: "details" }),

    defineField({
      name: "gallery",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Alt text" }],
        }),
      ],
      options: { layout: "grid" },
    }),
  ],
  orderings: [
    {
      title: "Completion date, newest",
      name: "completedDesc",
      by: [{ field: "completedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      category: "categories.0.title",
      featured: "featured",
      media: "coverImage",
    },
    prepare: ({ title, category, featured, media }) => ({
      title,
      subtitle: [featured ? "★ Featured" : null, category].filter(Boolean).join(" · "),
      media,
    }),
  },
});
