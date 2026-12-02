import type { Metadata } from "next";

import { Marker } from "@/components/home/sections";
import { FadeIn, RevealText } from "@/components/motion/reveal";
import { CopyButton } from "@/components/site/copy-button";
import { PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/seo";
import { lowerFirst } from "@/lib/utils";
import { sanityFetch } from "@/sanity/lib/fetch";
import { CATEGORIES_QUERY, PROFILE_QUERY, SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { Category, Profile, Settings } from "@/sanity/types";

import { EnquiryForm } from "./enquiry-form";
import { Faq } from "./faq";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with CURATEDBY.D. Based in Ahmedabad, Gujarat and available across India.",
  path: "/contact",
});

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}` : (items[0] ?? "");

export default async function ContactPage() {
  const [settings, profile, categories] = await Promise.all([
    sanityFetch<Settings>({ query: SETTINGS_QUERY }),
    sanityFetch<Profile>({ query: PROFILE_QUERY }),
    sanityFetch<Category[]>({ query: CATEGORIES_QUERY }),
  ]);

  const name = profile?.name?.split(" ")[0] ?? "Dhruv";
  const socials = settings?.socialLinks?.filter((s) => s.url) ?? [];
  const phoneHref = settings?.phone?.replace(/[^\d+]/g, "");
  const direct = [
    settings?.email ? { label: "Email", text: settings.email, href: `mailto:${settings.email}` } : null,
    settings?.phone ? { label: "Phone", text: settings.phone, href: `tel:${phoneHref}` } : null,
    ...socials.map((s) => ({
      label: s.platform ?? "Social",
      text: s.url!.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href: s.url!,
    })),
  ].filter((d): d is { label: string; text: string; href: string } => Boolean(d));

  const facts = [
    { label: "Based in", value: profile?.location ?? settings?.address },
    { label: "Availability", value: profile?.availability },
    { label: "Languages", value: profile?.languages?.join(", ") },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  // Every answer comes from the profile; questions without data are left out.
  const faq = [
    profile?.availability && {
      q: "Do you travel for shoots?",
      a: `Yes. ${name} is based in ${profile.location ?? "India"} and ${lowerFirst(profile.availability)}.`,
    },
    profile?.workingStyle && {
      q: "Do you shoot and edit?",
      a: `Both. ${name} works as a ${lowerFirst(profile.workingStyle)}, shooting photos, videos and reels and editing them personally.`,
    },
    profile?.onCamera && {
      q: "Can you appear on camera?",
      a: `Yes, ${name} is comfortable on camera for ${lowerFirst(profile.onCamera)}.`,
    },
    {
      q: "What formats do you deliver?",
      a: "Portrait 9:16 for reels and stories, and landscape 16:9 for films.",
    },
    profile?.equipment?.length && {
      q: "What do you shoot on?",
      a: `${list(profile.equipment)}.`,
    },
    profile?.languages?.length && {
      q: "Which languages do you work in?",
      a: `${list(profile.languages)}.`,
    },
  ].filter((f): f is { q: string; a: string } => Boolean(f));

  return (
    <>
      <PageHero
        eyebrow="Contact"
        meta={[profile?.location, profile?.availability].filter(Boolean).join(" — ") || undefined}
        title="Tell me about your project."
        intro="A few lines about what you’re making, when and where is all it takes to start."
      />

      <section className="container-site py-20 md:py-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-6">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Marker n="01">Direct</Marker>
              {direct.length > 0 ? (
                <ul className="mt-8 space-y-6">
                  {direct.map((d) => (
                    <li key={d.href}>
                      <FadeIn>
                        <div className="flex items-baseline justify-between gap-4">
                          <p className="label text-muted-foreground">{d.label}</p>
                          {d.label === "Email" && <CopyButton value={d.text} />}
                        </div>
                        <a
                          href={d.href}
                          target={d.href.startsWith("http") ? "_blank" : undefined}
                          rel={d.href.startsWith("http") ? "noreferrer" : undefined}
                          className="mt-1.5 inline-block font-serif text-2xl break-all decoration-gold decoration-1 underline-offset-4 hover:underline md:text-[1.75rem]"
                        >
                          {d.text}
                        </a>
                      </FadeIn>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-8 max-w-xs text-muted-foreground">
                  Direct contact details will be listed here shortly.
                </p>
              )}

              {facts.length > 0 && (
                <dl className="mt-12 border-t border-border">
                  {facts.map((f) => (
                    <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-border py-4">
                      <dt className="label text-muted-foreground">{f.label}</dt>
                      <dd className="text-right">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <Marker n="02">Enquiry</Marker>
            <RevealText text="Start a project" className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95]" />
            <FadeIn delay={0.15} className="mt-12">
              <EnquiryForm email={settings?.email} services={(categories ?? []).map((c) => c.title)} />
            </FadeIn>
          </div>
        </div>
      </section>

      {faq.length > 0 && (
        <section className="bg-secondary">
          <div className="container-site py-20 md:py-32">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-4">
                <Marker n="03">Questions</Marker>
                <RevealText text="Good to know" className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95]" />
              </div>
              <FadeIn className="lg:col-span-7 lg:col-start-6">
                <Faq items={faq} />
              </FadeIn>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
