import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";

/** Singleton: the Profile / About content. */
export const profileType = defineType({
  name: "profile",
  title: "Profile / About",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Role / tagline", type: "string" }),
    defineField({
      name: "portrait",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineField({ name: "shortBio", type: "text", rows: 3 }),
    defineField({ name: "bio", title: "Full bio", type: "blockContent" }),
    defineField({ name: "introVideo", type: "videoFile" }),
    defineField({
      name: "experience",
      title: "Selected experience",
      description:
        "Groups of clients, brands and kinds of work, e.g. \"Sports & Events\" → Star Sports India, Team Bharat",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "experienceGroup",
          fields: [
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "items",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
          ],
          preview: {
            select: { title: "title", items: "items" },
            prepare: ({ title, items }) => ({
              title,
              subtitle: Array.isArray(items) ? items.join(", ") : undefined,
            }),
          },
        }),
      ],
    }),
    defineField({ name: "location", title: "Based in", type: "string" }),
    defineField({
      name: "availability",
      type: "string",
      description: "e.g. \"Available across India\"",
    }),
    defineField({ name: "workingStyle", title: "Working style", type: "string" }),
    defineField({
      name: "languages",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "equipment",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "software",
      title: "Editing software",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "onCamera",
      title: "On camera",
      type: "string",
      description: "Kinds of on-camera / personal-branding work you're comfortable with",
    }),
    defineField({
      name: "brandLogos",
      title: "Brand logos",
      description: "Official logos of brands worked with. Upload SVG or transparent PNG.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "brandLogo",
          fields: [
            defineField({ name: "name", type: "string", validation: (r) => r.required() }),
            defineField({ name: "logo", type: "image", validation: (r) => r.required() }),
            defineField({ name: "url", title: "Website", type: "url" }),
          ],
          preview: { select: { title: "name", media: "logo" } },
        }),
      ],
    }),
    defineField({
      name: "highlights",
      description: "Quick stats, e.g. \"120+ projects\"",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            { name: "value", type: "string" },
            { name: "label", type: "string" },
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "portrait" } },
});
