"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/site/blocks";
import { cn } from "@/lib/utils";
import type { Category, Project } from "@/sanity/types";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Tile size by video orientation and featured flag. The grid uses dense
 * packing, so narrow portrait tiles fill gaps beside wide landscape ones.
 */
function tile(p: Project) {
  const portrait = p.orientation === "portrait";
  if (p.featured) {
    return portrait
      ? { cell: "md:col-span-6 lg:col-span-5", aspect: "aspect-4/5" }
      : { cell: "md:col-span-12", aspect: "aspect-video lg:aspect-21/9" };
  }
  return portrait
    ? { cell: "md:col-span-6 lg:col-span-4", aspect: "aspect-4/5" }
    : { cell: "md:col-span-12 lg:col-span-8", aspect: "aspect-video" };
}

const inCategory = (p: Project, slug: string) => p.categories?.some((c) => c.slug === slug) ?? false;

/** Project gallery with category filters. Only categories that have projects are offered. */
export function WorkGrid({
  projects,
  categories,
  initialFilter = "all",
}: {
  projects: Project[];
  categories: Category[];
  initialFilter?: string;
}) {
  const [filter, setFilterState] = useState(initialFilter);

  // Keep the filter in the URL (?category=…) so a filtered view can be shared.
  const setFilter = (slug: string) => {
    setFilterState(slug);
    const url = new URL(window.location.href);
    if (slug === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", slug);
    window.history.replaceState(null, "", url);
  };

  const used = useMemo(
    () => categories.filter((c) => projects.some((p) => inCategory(p, c.slug))),
    [projects, categories],
  );

  const shown = filter === "all" ? projects : projects.filter((p) => inCategory(p, filter));
  const options = [{ slug: "all", title: "All work" }, ...used];

  return (
    <>
      <div
        role="group"
        aria-label="Filter by category"
        className="mb-14 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-6"
      >
        {options.map((o) => {
          const on = filter === o.slug;
          const count = o.slug === "all" ? projects.length : projects.filter((p) => inCategory(p, o.slug)).length;
          return (
            <button
              key={o.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(o.slug)}
              className={cn(
                "relative pb-1 text-sm transition-colors duration-300",
                on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {o.title}
              <sup className="ml-1 text-[0.625rem] tabular-nums">{count}</sup>
              {on && (
                <motion.span
                  layoutId="work-filter"
                  className="absolute bottom-0 left-0 h-[1.5px] w-full bg-gold"
                  transition={{ duration: 0.5, ease: EASE }}
                />
              )}
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-flow-dense gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-24">
        <AnimatePresence mode="popLayout">
          {shown.map((project, i) => {
            const { cell, aspect } = tile(project);
            return (
              <motion.div
                key={project._id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className={cell}
              >
                <ProjectCard
                  project={project}
                  aspect={aspect}
                  sizes={project.featured ? "100vw" : "(min-width: 1024px) 66vw, 100vw"}
                  priority={i < 2}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

/** Reads ?category= from the URL to pre-select a filter (e.g. links from Services). */
export function WorkGridFromURL(props: { projects: Project[]; categories: Category[] }) {
  const requested = useSearchParams().get("category");
  // Only honour categories that actually have projects; otherwise show everything.
  const valid = requested && props.projects.some((p) => inCategory(p, requested)) ? requested : "all";
  return <WorkGrid key={valid} {...props} initialFilter={valid} />;
}
