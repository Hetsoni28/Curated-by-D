import type { SchemaTypeDefinition } from "sanity";

import { blockContentType } from "./blockContent";
import { categoryType } from "./category";
import { galleryType } from "./gallery";
import { profileType } from "./profile";
import { projectType } from "./project";
import { serviceType } from "./service";
import { siteSettingsType } from "./siteSettings";
import { videoType } from "./video";
import { videoFileType } from "./videoFile";

/** Document types that have exactly one document each. */
export const SINGLETON_TYPES = new Set(["profile", "siteSettings"]);

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    categoryType,
    projectType,
    videoType,
    galleryType,
    serviceType,
    profileType,
    siteSettingsType,
    blockContentType,
    videoFileType,
  ],
};
