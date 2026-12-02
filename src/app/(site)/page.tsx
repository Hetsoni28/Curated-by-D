import { Hero } from "@/components/home/hero";
import { WelcomeIntro } from "@/components/intro/welcome-intro";
import {
  CallToAction,
  CreditsSection,
  IntroSection,
  Marker,
  ProcessSection,
  ServicesSection,
} from "@/components/home/sections";
import { RevealText } from "@/components/motion/reveal";
import { ArrowLink, ProjectCard } from "@/components/site/blocks";
import { sanityFetch } from "@/sanity/lib/fetch";
import {
  CATEGORIES_QUERY,
  FEATURED_PROJECTS_QUERY,
  PROFILE_QUERY,
  SETTINGS_QUERY,
} from "@/sanity/lib/queries";
import type { Category, Profile, Project, Settings } from "@/sanity/types";

/** Wide/narrow, offset tiles for featured work. Portrait reels get the narrow slot. */
function featuredLayout(project: Project, i: number) {
  if (project.orientation === "portrait") {
    return { cell: i % 2 ? "md:col-span-5 md:col-start-8 md:mt-32" : "md:col-span-5", aspect: "aspect-4/5" };
  }
  return { cell: i % 2 ? "md:col-span-7 md:col-start-6 md:mt-24" : "md:col-span-7", aspect: "aspect-video" };
}

export default async function HomePage() {
  const [settings, profile, projects, categories] = await Promise.all([
    sanityFetch<Settings>({ query: SETTINGS_QUERY }),
    sanityFetch<Profile>({ query: PROFILE_QUERY }),
    sanityFetch<Project[]>({ query: FEATURED_PROJECTS_QUERY }),
    sanityFetch<Category[]>({ query: CATEGORIES_QUERY }),
  ]);

  const work = projects ?? [];
  const services = categories ?? [];
  const firstName = profile?.name?.split(" ")[0] ?? "Dhruv";

  // Sections are numbered in the order they actually appear.
  let count = 0;
  const next = () => String(++count).padStart(2, "0");

  return (
    <>
      <WelcomeIntro
        brand={settings?.title ?? "Curated by D"}
        director={profile?.name ?? "Dhruv"}
        tagline={settings?.heroHeading ?? "Every Frame Tells a Story."}
        location={profile?.location}
        backgroundImage={settings?.introImage}
        backgroundVideo={settings?.introVideo}
      >
        <Hero
          brand={settings?.title ?? "Curated by D"}
          tagline={settings?.heroHeading ?? "Every Frame Tells a Story."}
          subheading={settings?.heroSubheading}
          disciplines="Photography / Videography / Editing"
          location={profile?.location}
          availability={profile?.availability}
          video={settings?.heroVideo}
          image={settings?.heroImage}
        />
      </WelcomeIntro>

      {profile?.shortBio && <IntroSection profile={profile} n={next()} />}

      {work.length > 0 && (
        <section className="container-site pb-24 md:pb-40">
          <div className="flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-end md:justify-between">
            <div>
              <Marker n={next()}>Featured work</Marker>
              <RevealText text="Selected projects" className="mt-6 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]" />
            </div>
            <ArrowLink href="/our-work">All projects</ArrowLink>
          </div>
          <div className="mt-16 grid gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-28">
            {work.map((project, i) => {
              const { cell, aspect } = featuredLayout(project, i);
              return (
                <div key={project._id} className={cell}>
                  <ProjectCard project={project} aspect={aspect} priority={i === 0} />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {services.length > 0 && <ServicesSection categories={services} maker={firstName} n={next()} />}

      {profile?.experience && profile.experience.length > 0 && (
        <CreditsSection groups={profile.experience} logos={profile.brandLogos} n={next()} />
      )}

      {profile && (profile.equipment?.length || profile.workingStyle) && (
        <ProcessSection profile={profile} n={next()} />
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
