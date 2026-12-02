import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";

/** Singleton: site-wide settings and homepage hero. */
export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "general", title: "General", default: true },
    { name: "hero", title: "Homepage hero" },
    { name: "intro", title: "Welcome intro" },
    { name: "contact", title: "Contact & social" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "general",
      initialValue: "CURATEDBY.D",
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", type: "text", rows: 3, group: "general" }),
    defineField({ name: "logo", type: "image", group: "general" }),

    defineField({ name: "heroHeading", type: "string", group: "hero" }),
    defineField({ name: "heroSubheading", type: "text", rows: 2, group: "hero" }),
    defineField({
      name: "heroVideo",
      type: "videoFile",
      group: "hero",
      description: "Background video (takes priority over the image)",
    }),
    defineField({
      name: "heroImage",
      type: "image",
      group: "hero",
      description: "Click the image and drag the circle (hotspot) onto the subject: that point stays in frame on phones and tablets.",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),

    defineField({
      name: "introImage",
      title: "Intro background photo",
      type: "image",
      group: "intro",
      description: "A real behind-the-scenes photo, shown dimmed behind the intro.",
      options: { hotspot: true },
    }),
    defineField({
      name: "introVideo",
      title: "Intro background video",
      type: "file",
      group: "intro",
      description: "Short silent BTS loop (5–10 s, MP4). Takes priority over the photo.",
      options: { accept: "video/mp4,video/webm" },
    }),

    defineField({ name: "email", type: "string", group: "contact" }),
    defineField({ name: "phone", type: "string", group: "contact" }),
    defineField({ name: "address", type: "text", rows: 2, group: "contact" }),
    defineField({
      name: "socialLinks",
      type: "array",
      group: "contact",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            {
              name: "platform",
              type: "string",
              options: {
                list: ["Instagram", "YouTube", "LinkedIn", "Facebook", "Behance", "Pinterest", "X", "Other"],
              },
            },
            { name: "url", type: "url" },
          ],
          preview: { select: { title: "platform", subtitle: "url" } },
        }),
      ],
    }),

    defineField({ name: "ogImage", title: "Social share image", type: "image", group: "seo" }),
  ],
});
