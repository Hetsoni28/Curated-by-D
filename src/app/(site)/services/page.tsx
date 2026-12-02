import type { Metadata } from "next";

import { CallToAction, Marker } from "@/components/home/sections";
import { FadeIn, RevealText } from "@/components/motion/reveal";
import { HeroStats, PageHero } from "@/components/site/page-hero";
import { lowerFirst } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";
import { sanityFetch } from "@/sanity/lib/fetch";
import { CATEGORIES_QUERY, PROFILE_QUERY, SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { Category, Profile, Settings } from "@/sanity/types";

import { ServiceGrid } from "./service-grid";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Photography, videography, reel editing, brand and commercial content, sports, events and weddings, shot and edited by Dhruv.",
  path: "/services",
});

export default async function ServicesPage() {
  const [categories, profile, settings] = await Promise.all([
    sanityFetch<Category[]>({ query: CATEGORIES_QUERY }),
    sanityFetch<Profile>({ query: PROFILE_QUERY }),
    sanityFetch<Settings>({ query: SETTINGS_QUERY }),
  ]);
  const services = categories ?? [];
  const name = profile?.name?.split(" ")[0] ?? "Dhruv";
  const kit = profile?.equipment ?? [];
  const languages = profile?.languages ?? [];

  // A project from brief to delivery, described only with facts from the profile.
  const steps = [
    {
      title: "Brief",
      body: `Tell ${name} what you’re making, the date, the location and where it will be posted.`,
    },
    {
      title: "Shoot",
      body: kit.length
        ? `On location, anywhere in India, with ${kit.slice(0, 3).join(", ").replace(/, ([^,]*)$/, " and $1")}.`
        : "On location, anywhere in India.",
    },
    { title: "Edit", body: `${name} edits every project personally, from first cut to final export.` },
    { title: "Deliver", body: "Final files ready to post: portrait 9:16 reels or landscape 16:9 films." },
  ];

  let count = 0;
  const next = () => String(++count).padStart(2, "0");

  return (
    <>
      <PageHero
        eyebrow="Services"
        meta={[profile?.location, profile?.availability].filter(Boolean).join(" — ") || undefined}
        title="Nine ways to tell a story."
        intro={`Shot and edited by ${name}: photography, videography and reels for brands, artists and businesses.`}
        aside={
          <HeroStats
            stats={[
              { value: String(services.length).padStart(2, "0"), label: "Services" },
              { value: "1", label: "Creator" },
              ...(languages.length ? [{ value: String(languages.length), label: "Languages" }] : []),
            ]}
          />
        }
      />

      {/* The services */}
      {services.length > 0 && (
        <section className="container-site py-24 md:py-36">
          <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <Marker n={next()}>What I make</Marker>
              <RevealText text="Pick a discipline" className="mt-6 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]" />
            </div>
            {services.some((c) => (c.projectCount ?? 0) > 0) && (
              <FadeIn delay={0.15}>
                <p className="max-w-xs text-muted-foreground">Tap a discipline with projects to see the work.</p>
              </FadeIn>
            )}
          </div>
          <ServiceGrid categories={services} />
        </section>
      )}

      {/* How a project runs */}
      <section className="dark bg-background text-foreground">
        <div className="container-site py-24 md:py-36">
          <Marker n={next()}>How it works</Marker>
          <RevealText
            text="From brief to final cut."
            className="mt-6 max-w-[12ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]"
          />
          <ol className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4 md:mt-24">
            {steps.map((step, i) => (
              <li key={step.title} className="bg-background">
                <FadeIn delay={i * 0.08} className="flex h-full flex-col p-6 md:p-8">
                  <span className="font-serif text-6xl leading-none text-gold italic md:text-7xl">{i + 1}</span>
                  <h3 className="mt-10 text-3xl md:mt-16 md:text-4xl">{step.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{step.body}</p>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* In front of the camera */}
      {profile?.onCamera && (
        <section className="container-site py-24 md:py-36">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Marker n={next()}>Also on camera</Marker>
              <RevealText
                text="Need a face for the story?"
                className="mt-6 max-w-[13ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]"
              />
            </div>
            <FadeIn delay={0.15} className="md:col-span-4 md:col-start-9">
              <p className="text-lg leading-relaxed text-muted-foreground">
                {name} is comfortable in front of the camera too, for{" "}
                <span className="text-foreground">{lowerFirst(profile.onCamera)}</span>.
              </p>
            </FadeIn>
          </div>
        </section>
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
