import { BulbOutlineIcon } from "@sanity/icons/BulbOutline";
import { CogIcon } from "@sanity/icons/Cog";
import { ImagesIcon } from "@sanity/icons/Images";
import { PlayIcon } from "@sanity/icons/Play";
import { ProjectsIcon } from "@sanity/icons/Projects";
import { TagIcon } from "@sanity/icons/Tag";
import { UserIcon } from "@sanity/icons/User";
import type { StructureBuilder, StructureResolver } from "sanity/structure";

const singleton = (S: StructureBuilder, type: string, title: string, icon: typeof CogIcon) =>
  S.listItem()
    .title(title)
    .id(type)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Curated by D: Content Dashboard")
    .items([
      S.listItem()
        .title("Categories")
        .icon(TagIcon)
        .child(
          S.documentTypeList("category")
            .title("Categories (9 entries)")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.listItem()
        .title("Completed Projects")
        .icon(ProjectsIcon)
        .child(
          S.list()
            .title("Completed Projects")
            .items([
              S.listItem()
                .title("All projects")
                .icon(ProjectsIcon)
                .child(
                  S.documentTypeList("project")
                    .title("All projects")
                    .defaultOrdering([{ field: "completedAt", direction: "desc" }]),
                ),
              S.listItem()
                .title("By category")
                .icon(TagIcon)
                .child(
                  S.documentTypeList("category")
                    .title("Projects by category")
                    .defaultOrdering([{ field: "order", direction: "asc" }])
                    .child((categoryId) =>
                      S.documentList()
                        .title("Projects")
                        .apiVersion("2026-12-01")
                        .filter('_type == "project" && $categoryId in categories[]._ref')
                        .params({ categoryId })
                        .initialValueTemplates([
                          S.initialValueTemplateItem("project-by-category", { categoryId }),
                        ]),
                    ),
                ),
              S.listItem()
                .title("Featured")
                .child(
                  S.documentList()
                    .title("Featured projects")
                    .apiVersion("2026-12-01")
                    .filter('_type == "project" && featured == true'),
                ),
            ]),
        ),
      S.documentTypeListItem("video").title("Videos").icon(PlayIcon),
      S.documentTypeListItem("gallery").title("Photography Gallery").icon(ImagesIcon),
      S.listItem()
        .title("Services")
        .icon(BulbOutlineIcon)
        .child(
          S.documentTypeList("service")
            .title("Services")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.divider(),
      singleton(S, "profile", "Profile / About", UserIcon),
      singleton(S, "siteSettings", "Site Settings", CogIcon),
    ]);
