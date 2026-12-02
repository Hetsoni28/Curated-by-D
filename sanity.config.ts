"use client";

/**
 * Sanity Studio config ("Curated by D"), mounted at /studio
 * (src/app/studio/[[...tool]]/page.tsx).
 */
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema, SINGLETON_TYPES } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

const SINGLETON_ACTIONS = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "curated-by-d",
  title: "Curated by D",
  basePath: "/studio",
  projectId,
  dataset,

  schema: {
    types: schema.types,
    templates: (templates) => [
      // Singletons can't be created from the "+ New" menu.
      ...templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
      {
        id: "project-by-category",
        title: "Project in category",
        schemaType: "project",
        parameters: [{ name: "categoryId", type: "string" }],
        value: ({ categoryId }: { categoryId: string }) => ({
          categories: [{ _type: "reference", _ref: categoryId, _key: categoryId }],
        }),
      },
    ],
  },

  document: {
    // Singletons can't be duplicated or deleted.
    actions: (input, context) =>
      SINGLETON_TYPES.has(context.schemaType)
        ? input.filter(({ action }) => action && SINGLETON_ACTIONS.has(action))
        : input,
  },

  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});
