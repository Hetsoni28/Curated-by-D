import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";

import { FadeIn, MaskReveal, RevealText } from "@/components/motion/reveal";
import { SanityImage } from "@/components/sanity/sanity-image";
import { VideoPlayer } from "@/components/sanity/video-player";
import { ArrowLink, ProjectCard } from "@/components/site/blocks";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { pageMetadata } from "@/lib/seo";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import { PROJECT_QUERY, PROJECT_SLUGS_QUERY } from "@/sanity/lib/queries";
import type { ProjectDetail } from "@/sanity/types";

/** Used only when no project is published yet, so the route can still be built. */
const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const slugs = (await sanityFetch<string[]>({ query: PROJECT_SLUGS_QUERY })) ?? [];
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

const getProject = (slug: string) =>
  slug === PLACEHOLDER
    ? Promise.resolve(null)
    : sanityFetch<ProjectDetail>({ query: PROJECT_QUERY, params: { slug } });

export async function generateMetadata({ params }: PageProps<"/our-work/[slug]">): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return { title: "Project not found", robots: { index: false } };
  return pageMetadata({
    title: project.title,
    description:
      project.summary ??
      [project.categories?.[0]?.title, project.client && `for ${project.client}`, "by CURATEDBY.D"]
        .filter(Boolean)
        .join(" "),
    path: `/our-work/${project.slug}`,
    // The project's own cover becomes its share image.
    image: project.coverImage?.asset
      ? urlFor(project.coverImage).width(1200).height(630).fit("crop").url()
      : undefined,
  });
}

const formatDate = (date?: string) =>
  date
    ? new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : undefined;

export default async function ProjectPage({ params }: PageProps<"/our-work/[slug]">) {
  const project = await getProject((await params).slug);
  if (!project) notFound();

  const portrait = project.orientation === "portrait";
  const facts = [
    { label: "Client", value: project.client },
    { label: "Requirement", value: project.requirement },
    { label: "Role", value: project.role },
    { label: "Equipment", value: project.equipment?.join(" + ") },
    { label: "Final delivery", value: project.deliverable },
    { label: "Duration", value: project.duration },
    { label: "Location", value: project.location },
    { label: "Completed", value: formatDate(project.completedAt) },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  const extraVideos = project.videos?.filter((v) => v.file?.url) ?? [];

  return (
    <article>
      {/* Title */}
      <header className="container-site pt-12 pb-10 md:pt-20 md:pb-14">
        <FadeIn className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Our Work", href: "/our-work" },
              { label: project.title },
            ]}
          />
          {project.categories && project.categories.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Categories">
              {project.categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/our-work?category=${c.slug}`} className="inline-flex min-h-11 items-center">
                    <Badge className="transition-colors hover:border-gold hover:text-foreground">{c.title}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </FadeIn>
        <RevealText
          as="h1"
          text={project.title}
          className="mt-8 max-w-[16ch] text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95]"
        />
        {project.summary && (
          <FadeIn delay={0.25}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {project.summary}
            </p>
          </FadeIn>
        )}
      </header>

      {/* Player + facts. Portrait reels sit beside the facts; landscape films run full width. */}
      <section className="container-site">
        <div className={portrait ? "grid gap-12 md:grid-cols-12 md:gap-6" : ""}>
          <FadeIn delay={0.2} y={24} className={portrait ? "md:col-span-6 lg:col-span-5" : ""}>
            <VideoPlayer
              video={project.video ?? null}
              cover={project.coverImage}
              title={project.title}
              duration={project.duration}
              orientation={project.orientation}
            />
          </FadeIn>

          {facts.length > 0 && (
            <dl
              className={
                portrait
                  ? "self-end md:col-span-5 md:col-start-8"
                  : "mt-12 grid gap-x-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-4"
              }
            >
              {facts.map((f, i) => (
                <FadeIn key={f.label} delay={0.05 * i} className="border-t border-border py-5">
                  <dt className="label text-muted-foreground">{f.label}</dt>
                  <dd className="mt-2 font-serif text-xl leading-snug md:text-2xl">{f.value}</dd>
                </FadeIn>
              ))}
            </dl>
          )}
        </div>
      </section>

      {/* Story */}
      {project.description && (
        <section className="container-site py-20 md:py-32">
          <div className="grid gap-8 md:grid-cols-12">
            <p className="label text-muted-foreground md:col-span-3">The project</p>
            <FadeIn className="md:col-span-7">
              <div className="space-y-5 text-lg leading-relaxed text-muted-foreground [&_a]:underline [&_a]:decoration-gold [&_h2]:mt-10 [&_h2]:text-3xl [&_h2]:text-foreground [&_h3]:mt-8 [&_h3]:text-2xl [&_h3]:text-foreground [&_strong]:font-medium [&_strong]:text-foreground">
                <PortableText value={project.description} />
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Stills */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="container-site py-16 md:py-24">
          <p className="label text-muted-foreground">Stills</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {project.gallery.map((img, i) =>
              img.asset ? (
                <MaskReveal
                  key={img._key}
                  delay={(i % 2) * 0.1}
                  className={i % 3 === 0 ? "aspect-video bg-muted md:col-span-2" : "aspect-4/5 bg-muted"}
                >
                  <SanityImage
                    image={img}
                    alt={img.alt ?? `${project.title}, still ${i + 1}`}
                    width={i % 3 === 0 ? 2000 : 1200}
                    height={i % 3 === 0 ? 1125 : 1500}
                    sizes={i % 3 === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                    className="h-full w-full object-cover"
                  />
                </MaskReveal>
              ) : null,
            )}
          </div>
        </section>
      )}

      {/* More videos */}
      {extraVideos.length > 0 && (
        <section className="container-site py-16 md:py-24">
          <p className="label text-muted-foreground">More from this project</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {extraVideos.map((v) => (
              <div key={v._id}>
                <VideoPlayer video={v.file ?? null} cover={v.thumbnail} title={v.title} />
                <p className="mt-3 font-serif text-xl">{v.title}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      <section className="container-site py-20 md:py-32">
        <div className="flex flex-col gap-6 border-t border-border pt-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-muted-foreground">Related projects</p>
            <h2 className="mt-4 text-4xl leading-none md:text-6xl">Keep watching</h2>
          </div>
          <ArrowLink href="/our-work">All projects</ArrowLink>
        </div>
        {project.related && project.related.length > 0 ? (
          <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {project.related.map((p) => (
              <ProjectCard
                key={p._id}
                project={p}
                aspect="aspect-4/5"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            ))}
          </div>
        ) : (
          <p className="mt-10 max-w-md text-muted-foreground">
            More projects in this category are on the way.
          </p>
        )}
      </section>
    </article>
  );
}
