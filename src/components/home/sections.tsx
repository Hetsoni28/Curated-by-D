import Link from "next/link";

import { FadeIn, RevealText } from "@/components/motion/reveal";
import { SanityImage } from "@/components/sanity/sanity-image";
import { VideoPlayer } from "@/components/sanity/video-player";
import { cn } from "@/lib/utils";
import type { BrandLogo, Category, Profile, Settings } from "@/sanity/types";

/**
 * Small uppercase section label. `n` is accepted for existing callers but no
 * longer shown.
 */
export function Marker({ children, className }: { n?: string; children: React.ReactNode; className?: string }) {
  return <p className={cn("label flex items-center gap-3", className)}>{children}</p>;
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

/** Plain text of a Portable Text paragraph. */
const blockText = (b: { children?: { text?: string }[] }) =>
  (b.children ?? []).map((c) => c.text ?? "").join("").trim();

export function IntroSection({ profile, n }: { profile: NonNullable<Profile>; n: string }) {
  const firstName = profile.name?.split(" ")[0] ?? "Dhruv";

  // The full bio when there is one; otherwise the short bio split into sentences.
  const paragraphs = (profile.bio ?? [])
    .map((b) => blockText(b as { children?: { text?: string }[] }))
    .filter(Boolean);
  const [lead, ...rest] =
    paragraphs.length > 0 ? paragraphs : (profile.shortBio ?? "").split(/(?<=\.)\s+/).filter(Boolean);

  const stats = [
    ...(profile.highlights ?? []).map((h) => ({ value: h.value, label: h.label })),
    profile.workingStyle ? { value: "Solo", label: "Shoots & edits" } : null,
    profile.availability
      ? { value: "Pan‑India", label: `Based in ${profile.location?.split(",")[0] ?? "India"}` }
      : null,
  ].filter((s): s is { value: string | undefined; label: string | undefined } => Boolean(s));

  const video = profile.introVideo?.url ? profile.introVideo : null;

  return (
    <section className="container-site py-24 md:py-40">
      <div className="grid gap-12 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <Marker n={n}>About</Marker>
            {profile.portrait?.asset && !video && (
              <FadeIn delay={0.1} className="mt-8 aspect-4/5 max-w-[18rem] overflow-hidden bg-muted">
                <SanityImage
                  image={profile.portrait}
                  alt={profile.portrait.alt ?? profile.name ?? ""}
                  width={720}
                  height={900}
                  sizes="18rem"
                  className="h-full w-full object-cover"
                />
              </FadeIn>
            )}
            {profile.role && (
              <FadeIn delay={0.15} className="mt-8 max-w-[18rem]">
                <p className="label leading-relaxed text-muted-foreground">{profile.role}</p>
              </FadeIn>
            )}
          </div>
        </div>

        <div className="md:col-span-8">
          <FadeIn>
            <p className="font-serif text-2xl text-muted-foreground italic md:text-3xl">Hi, I’m {firstName}.</p>
          </FadeIn>
          {lead && (
            <RevealText
              as="p"
              text={lead}
              className="mt-6 font-serif text-[clamp(1.875rem,3.6vw,3.25rem)] leading-[1.12] tracking-[-0.02em]"
            />
          )}
          {rest.length > 0 && (
            <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-x-10">
              {rest.map((para, i) => (
                <FadeIn key={i} delay={0.1 + i * 0.06}>
                  <p className="text-lg leading-relaxed text-muted-foreground">{para}</p>
                </FadeIn>
              ))}
            </div>
          )}

          {stats.length > 0 && (
            <dl className="mt-16 grid grid-cols-2 border-t border-border lg:grid-cols-4">
              {stats.map((s, i) => (
                <FadeIn
                  key={s.label ?? i}
                  delay={i * 0.07}
                  className={cn(
                    "flex flex-col-reverse justify-end gap-2 border-b border-border py-6 pr-4 pl-0",
                    i % 2 === 1 && "pl-5 lg:pl-0",
                    i % 2 === 0 && "border-r lg:border-r-0",
                    "lg:border-b-0",
                  )}
                >
                  <dt className="label text-muted-foreground">{s.label}</dt>
                  <dd className="font-serif text-[2rem] leading-none tracking-tight whitespace-nowrap sm:text-4xl md:text-5xl">
                    {s.value}
                  </dd>
                </FadeIn>
              ))}
            </dl>
          )}

          {video && (
            <FadeIn className="mt-16">
              <p className="label mb-4 text-muted-foreground">Introduction</p>
              <VideoPlayer
                video={video}
                cover={profile.portrait}
                title={`${profile.name ?? firstName}, introduction`}
              />
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export function ServicesSection({ categories, n, maker }: { categories: Category[]; n: string; maker: string }) {
  return (
    <section className="dark bg-background text-foreground">
      <div className="container-site py-24 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Marker n={n}>Services</Marker>
            <RevealText text="What I make" className="mt-6 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]" />
          </div>
          <FadeIn delay={0.15} className="md:col-span-4 md:col-start-9">
            <p className="text-lg leading-relaxed text-muted-foreground">
              {categories.length} disciplines, shot and edited by {maker}.
            </p>
          </FadeIn>
        </div>

        <ol className="mt-16 border-t border-border md:mt-24">
          {categories.map((c, i) => (
            <li key={c._id}>
              <FadeIn y={10} delay={Math.min(i, 5) * 0.03}>
                <Link
                  href="/services"
                  className="group relative -mx-3 grid grid-cols-[2.75rem_1fr_auto] items-baseline gap-4 overflow-hidden border-b border-border px-3 py-5 md:-mx-5 md:grid-cols-[5rem_1fr_auto] md:px-5 md:py-7"
                >
                  {/* Gold fill rises on hover. */}
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-editorial group-hover:scale-y-100"
                  />
                  <span className="label relative tabular-nums text-muted-foreground transition-colors duration-300 group-hover:text-midnight">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative font-serif text-[clamp(1.75rem,4.2vw,3.75rem)] leading-none transition-[color,transform] duration-500 ease-editorial group-hover:translate-x-2 group-hover:text-midnight">
                    {c.title}
                  </span>
                  <span
                    aria-hidden
                    className="relative -translate-x-3 text-xl text-midnight opacity-0 transition-[opacity,transform] duration-500 ease-editorial group-hover:translate-x-0 group-hover:opacity-100"
                  >
                    →
                  </span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Credits                                                             */
/* ------------------------------------------------------------------ */

export function CreditsSection({
  groups,
  logos,
  n,
}: {
  groups: NonNullable<NonNullable<Profile>["experience"]>;
  logos?: BrandLogo[];
  n: string;
}) {
  return (
    <section className="container-site py-24 md:py-40">
      <div className="text-center">
        <Marker n={n} className="justify-center">
          Credits
        </Marker>
        <RevealText text="Worked with" className="mt-6 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]" />
      </div>

      {logos && logos.some((l) => l.logo?.url) && (
        <ul className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-8 md:mt-20 md:gap-x-14 lg:flex-nowrap">
          {logos
            .filter((l) => l.logo?.url)
            .map((l, i) => (
              <li key={l._key}>
                <FadeIn delay={i * 0.08}>
                  <a
                    href={l.url ?? undefined}
                    target={l.url ? "_blank" : undefined}
                    rel={l.url ? "noreferrer" : undefined}
                    className="block transition-transform duration-700 ease-editorial hover:scale-105"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={l.logo!.url}
                      alt={l.name}
                      width={l.logo!.width}
                      height={l.logo!.height}
                      loading="lazy"
                      className="h-[4.5rem] w-auto md:h-24 lg:h-28"
                    />
                  </a>
                </FadeIn>
              </li>
            ))}
        </ul>
      )}

      <div className="mx-auto mt-20 grid max-w-6xl gap-x-8 gap-y-14 text-center sm:grid-cols-2 lg:grid-cols-4 md:mt-28">
        {groups.map((g, gi) => (
          <div key={g._key}>
            <FadeIn delay={gi * 0.08}>
              <p className="label text-muted-foreground">{g.title}</p>
              <span aria-hidden className="rule mx-auto mt-4 w-6 text-gold" />
            </FadeIn>
            <ul className="mt-6 space-y-2.5">
              {g.items?.map((item, i) => (
                <li key={item}>
                  <FadeIn y={8} delay={gi * 0.08 + i * 0.05}>
                    <span className="font-serif text-xl leading-snug md:text-[1.625rem]">{item}</span>
                  </FadeIn>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How I work + the kit                                                */
/* ------------------------------------------------------------------ */

const KIT_ROLE: [RegExp, string][] = [
  [/iphone|camera/i, "Camera"],
  [/gimbal/i, "Stabilisation"],
  [/drone/i, "Aerials"],
  [/mic/i, "Sound"],
  [/stand|tripod/i, "Support"],
  [/laptop/i, "Editing"],
];
const roleFor = (item: string) => KIT_ROLE.find(([re]) => re.test(item))?.[1];

/** Numbered equipment list styled as a spec sheet. */
export function KitList({ kit }: { kit: string[] }) {
  return (
    <>
      <div className="flex items-baseline justify-between border-b border-foreground pb-4">
        <p className="label">The kit</p>
        <p className="label text-muted-foreground tabular-nums">{String(kit.length).padStart(2, "0")} items</p>
      </div>
      <ul>
        {kit.map((item, i) => (
          <li key={item}>
            <FadeIn
              y={8}
              delay={i * 0.05}
              className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-b border-border py-5"
            >
              <span className="label tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-2xl md:text-3xl">{item}</span>
              {roleFor(item) && <span className="label text-muted-foreground">{roleFor(item)}</span>}
            </FadeIn>
          </li>
        ))}
      </ul>
    </>
  );
}

export function ProcessSection({ profile, n }: { profile: NonNullable<Profile>; n: string }) {
  const facts = [
    { label: "Working style", value: profile.workingStyle },
    { label: "On camera", value: profile.onCamera },
    { label: "Languages", value: profile.languages?.join(", ") },
    { label: "Based in", value: [profile.location, profile.availability].filter(Boolean).join(" · ") || undefined },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));
  const kit = profile.equipment ?? [];

  return (
    <section className="bg-secondary">
      <div className="container-site py-24 md:py-36">
        <div className="grid gap-16 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <Marker n={n}>How I work</Marker>
            <RevealText
              text="One creator, from shoot to final cut."
              className="mt-6 max-w-[12ch] text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95]"
            />
            {facts.length > 0 && (
              <dl className="mt-12 space-y-6">
                {facts.map((f, i) => (
                  <FadeIn key={f.label} delay={i * 0.06}>
                    <dt className="label text-muted-foreground">{f.label}</dt>
                    <dd className="mt-1.5 text-lg">{f.value}</dd>
                  </FadeIn>
                ))}
              </dl>
            )}
          </div>

          {kit.length > 0 && (
            <div className="md:col-span-6 md:col-start-7">
              <KitList kit={kit} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action                                              */
/* ------------------------------------------------------------------ */

export function CallToAction({
  n,
  location,
  availability,
  settings,
}: {
  n: string;
  location?: string;
  availability?: string;
  settings?: Settings;
}) {
  const socials = settings?.socialLinks?.filter((s) => s.url) ?? [];
  const phoneHref = settings?.phone?.replace(/[^\d+]/g, "");
  const contacts = [
    settings?.email ? { label: "Email", text: settings.email, href: `mailto:${settings.email}` } : null,
    settings?.phone ? { label: "Phone", text: settings.phone, href: `tel:${phoneHref}` } : null,
    ...socials.map((s) => ({
      label: s.platform ?? "Social",
      text: s.url!.replace(/^https?:\/\/(www\.)?/, ""),
      href: s.url!,
    })),
  ].filter((c): c is { label: string; text: string; href: string } => Boolean(c));

  return (
    <section className="bg-gold text-midnight">
      <div className="container-site py-24 md:py-36">
        <Marker n={n} className="text-midnight">
          Let’s talk
        </Marker>
        <RevealText
          text="Have a story to tell?"
          className="mt-8 max-w-[11ch] text-[clamp(3rem,10vw,10rem)] leading-[0.88] tracking-[-0.04em]"
        />
        <div className="mt-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <FadeIn delay={0.2}>
            <Link
              href="/contact"
              className="group inline-flex h-14 items-center gap-4 bg-midnight pr-6 pl-7 text-sm font-medium tracking-wide text-ivory transition-colors duration-500 hover:bg-midnight/85 md:h-16 md:pr-7 md:pl-8"
            >
              Start a project
              <span aria-hidden className="transition-transform duration-500 ease-editorial group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </FadeIn>
          {(location || availability) && (
            <FadeIn delay={0.3}>
              <p className="label text-midnight/70">{[location, availability].filter(Boolean).join(" — ")}</p>
            </FadeIn>
          )}
        </div>

        {contacts.length > 0 && (
          <dl className="mt-16 grid border-t border-midnight/20 sm:grid-cols-2 lg:grid-cols-4">
            {contacts.map((c) => (
              <FadeIn key={c.label + c.href} className="border-b border-midnight/20 py-5 sm:pr-6">
                <dt className="label text-midnight/60">{c.label}</dt>
                <dd className="mt-2">
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                    className="font-serif text-xl break-all decoration-1 underline-offset-4 hover:underline md:text-2xl"
                  >
                    {c.text}
                  </a>
                </dd>
              </FadeIn>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
