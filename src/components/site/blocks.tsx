import Link from "next/link";

import { FadeIn, MaskReveal, RevealText } from "@/components/motion/reveal";
import { SanityImage } from "@/components/sanity/sanity-image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { BrandLogo, Project } from "@/sanity/types";

/** Opening block for an inner page: index label, large serif title, optional lede. */
export function PageIntro({
  index,
  label,
  title,
  lede,
}: {
  index: string;
  label: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="container-site pt-16 pb-14 md:pt-28 md:pb-24">
      <FadeIn className="flex items-center gap-4">
        <span className="label text-muted-foreground">{index}</span>
        <span className="rule w-8 text-gold" />
        <span className="label">{label}</span>
      </FadeIn>
      <RevealText
        as="h1"
        text={title}
        className="mt-8 max-w-[14ch] text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95]"
      />
      {lede && (
        <FadeIn delay={0.25}>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground md:ml-[8.333%] md:text-xl">
            {lede}
          </p>
        </FadeIn>
      )}
    </section>
  );
}

/** Label + title row that opens a section, with an optional link on the right. */
export function SectionHead({
  label,
  title,
  link,
}: {
  label: string;
  title: string;
  link?: { href: string; text: string };
}) {
  return (
    <div className="flex flex-col gap-6 border-t border-border pt-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="label text-muted-foreground">{label}</p>
        <RevealText text={title} className="mt-4 text-4xl leading-none md:text-6xl" />
      </div>
      {link && <ArrowLink href={link.href}>{link.text}</ArrowLink>}
    </div>
  );
}

/** Text link with a thin gold underline that draws in on hover. */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex min-h-11 items-center gap-3 text-sm tracking-wide", className)}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-editorial group-hover:scale-x-100" />
      </span>
      <span aria-hidden className="transition-transform duration-500 ease-editorial group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

const year = (date?: string) => (date ? date.slice(0, 4) : undefined);

/** Default thumbnail shape for a project, from its video orientation. */
export const thumbAspect = (p: Project) => (p.orientation === "portrait" ? "aspect-4/5" : "aspect-video");

/** Project tile: masked cover, play cue, then title, category and year. Links to the project page. */
export function ProjectCard({
  project,
  aspect,
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority,
  onPlay,
}: {
  project: Project;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  /** When set (and the project has a video), shows a play button that calls it instead of navigating. */
  onPlay?: (project: Project) => void;
}) {
  const category = project.categories?.[0]?.title;
  const meta = [category, year(project.completedAt)].filter(Boolean);
  const portrait = project.orientation === "portrait";

  return (
    <article className="group relative">
      <Link href={`/our-work/${project.slug}`} className="block" aria-label={project.title}>
        <MaskReveal className={cn("relative bg-muted", aspect ?? thumbAspect(project))}>
          {project.coverImage?.asset && (
            <SanityImage
              image={project.coverImage}
              alt={project.coverImage.alt ?? project.title}
              width={portrait ? 1200 : 1920}
              height={portrait ? 1500 : 1080}
              sizes={sizes}
              priority={priority}
              className="h-full w-full object-cover transition-transform duration-[1.4s] ease-editorial group-hover:scale-[1.03]"
            />
          )}
          <span className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            {project.hasVideo && (
              <Badge variant="dark">
                <svg viewBox="0 0 24 24" className="size-2.5" aria-hidden>
                  <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
                </svg>
                {project.duration ?? "Film"}
              </Badge>
            )}
            {project.featured && <Badge variant="gold">Featured</Badge>}
          </span>
        </MaskReveal>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="text-2xl leading-tight decoration-gold decoration-1 underline-offset-4 group-hover:underline md:text-[1.75rem]">
            {project.title}
          </h3>
          {meta.length > 0 && (
            <p className="label shrink-0 text-muted-foreground">{meta.join(" · ")}</p>
          )}
        </div>
        {(project.client || project.role) && (
          <p className="mt-1.5 text-sm text-muted-foreground">
            {[project.client, project.role].filter(Boolean).join(" — ")}
          </p>
        )}
      </Link>

      {onPlay && project.hasVideo && (
        <button
          type="button"
          onClick={() => onPlay(project)}
          aria-label={`Play ${project.title}`}
          className="absolute top-4 right-4 flex size-14 items-center justify-center rounded-full bg-ivory text-midnight opacity-90 shadow-lg transition-[transform,opacity] duration-500 ease-editorial hover:scale-110 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
        >
          <svg viewBox="0 0 24 24" className="ml-0.5 size-5" aria-hidden>
            <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
          </svg>
        </button>
      )}
    </article>
  );
}

/** Groups of clients and kinds of work, from Profile → Selected experience. */
export function ExperienceList({
  groups,
}: {
  groups: { _key: string; title?: string; items?: string[] }[];
}) {
  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((g, i) => (
        <FadeIn key={g._key} delay={i * 0.08} className="border-t border-border pt-5">
          <p className="label text-muted-foreground">
            {String(i + 1).padStart(2, "0")} — {g.title}
          </p>
          <ul className="mt-5 space-y-2">
            {g.items?.map((item) => (
              <li key={item} className="font-serif text-xl leading-snug md:text-2xl">
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
      ))}
    </div>
  );
}

/**
 * Official brand logos in equal cells, kept in their original colours.
 * Plain <img> so SVG logos stay sharp at any size.
 */
export function BrandLogos({ logos }: { logos: BrandLogo[] }) {
  const items = logos.filter((l) => l.logo?.url);
  if (items.length === 0) return null;
  return (
    <ul className="grid grid-cols-2 border-t border-l border-border sm:grid-cols-3 lg:grid-cols-4">
      {items.map((l, i) => {
        const img = (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={l.logo!.url}
            alt={l.name}
            width={l.logo!.width}
            height={l.logo!.height}
            loading="lazy"
            className="h-auto max-h-14 w-auto max-w-[70%] object-contain transition-transform duration-700 ease-editorial group-hover:scale-105 md:max-h-16"
          />
        );
        return (
          <li key={l._key} className="border-r border-b border-border">
            <FadeIn delay={i * 0.06} className="h-full">
              {l.url ? (
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex aspect-[3/2] items-center justify-center"
                >
                  {img}
                </a>
              ) : (
                <div className="group flex aspect-[3/2] items-center justify-center">{img}</div>
              )}
            </FadeIn>
          </li>
        );
      })}
    </ul>
  );
}
