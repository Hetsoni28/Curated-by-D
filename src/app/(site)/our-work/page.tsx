import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { CallToAction, CreditsSection, Marker } from "@/components/home/sections";
import { FadeIn } from "@/components/motion/reveal";
import { HeroStats, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/seo";
import { sanityFetch } from "@/sanity/lib/fetch";
import { CATEGORIES_QUERY, PROFILE_QUERY, PROJECTS_QUERY, SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { Category, Profile, Project, Settings } from "@/sanity/types";

import { WorkGrid, WorkGridFromURL } from "./work-grid";

export const metadata: Metadata = pageMetadata({
  title: "Our Work",
  description: "Completed projects: films, reels and photography by Curated by D.",
  path: "/our-work",
});

export default async function OurWorkPage() {
  const [projects, categories, profile, settings] = await Promise.all([
    sanityFetch<Project[]>({ query: PROJECTS_QUERY }),
    sanityFetch<Category[]>({ query: CATEGORIES_QUERY }),
    sanityFetch<Profile>({ query: PROFILE_QUERY }),
    sanityFetch<Settings>({ query: SETTINGS_QUERY }),
  ]);
  const list = projects ?? [];
  const cats = categories ?? [];
  const usedCategories = cats.filter((c) => list.some((p) => p.categories?.some((pc) => pc.slug === c.slug)));
  const films = list.filter((p) => p.hasVideo).length;

  let count = 0;
  const next = () => String(++count).padStart(2, "0");

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        meta={list.length > 0 ? `${String(list.length).padStart(2, "0")} projects` : undefined}
        title="Selected work."
        intro="Films, reels and photographs, each one shot and edited start to finish."
        aside={
          list.length > 0 ? (
            <HeroStats
              stats={[
                { value: String(list.length).padStart(2, "0"), label: "Projects" },
                { value: String(usedCategories.length).padStart(2, "0"), label: "Categories" },
                { value: String(films).padStart(2, "0"), label: "Films" },
              ]}
            />
          ) : undefined
        }
      />

      <section className="container-site py-20 md:py-32">
        {list.length > 0 ? (
          <>
            <Marker n={next()} className="mb-8">
              Projects
            </Marker>
            {/* Server render shows everything; the URL's ?category= is applied once it is read. */}
            <Suspense fallback={<WorkGrid projects={list} categories={cats} />}>
              <WorkGridFromURL projects={list} categories={cats} />
            </Suspense>
          </>
        ) : (
          <FadeIn className="grid gap-10 border-t border-border pt-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Marker n={next()}>Projects</Marker>
              <p className="mt-6 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.02em]">
                First projects are <span className="text-muted-foreground italic">in the edit.</span>
              </p>
            </div>
            <div className="md:col-span-5 md:col-start-8 md:self-end">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Finished films and reels will appear here as they’re published. Until then, see the
                credits below, or start a project of your own.
              </p>
              <Link
                href="/contact"
                className="group mt-8 inline-flex h-12 items-center gap-3 bg-foreground px-6 text-sm tracking-wide text-background"
              >
                Start a project
                <span aria-hidden className="transition-transform duration-500 ease-editorial group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </FadeIn>
        )}
      </section>

      {profile?.experience && profile.experience.length > 0 && (
        <div className="border-t border-border">
          <CreditsSection groups={profile.experience} logos={profile.brandLogos} n={next()} />
        </div>
      )}

      <CallToAction
        n={next()}
        location={profile?.location}
        availability={profile?.availability}
        settings={settings}
      />
    </>
  );
}
