import { PlayIcon } from "@sanity/icons/Play";
import { defineField, defineType } from "sanity";

/** A video uploaded to Sanity Assets (served from cdn.sanity.io). */
export const videoFileType = defineType({
  name: "videoFile",
  title: "Video",
  type: "file",
  icon: PlayIcon,
  options: { accept: "video/*" },
  fields: [
    defineField({ name: "caption", type: "string" }),
    defineField({
      name: "poster",
      type: "image",
      description: "Image shown before the video plays",
    }),
  ],
});
