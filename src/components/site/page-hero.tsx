import { Headline } from "@/components/home/hero";
import { FadeIn } from "@/components/motion/reveal";

/**
 * Dark title hero for inner pages, matching the homepage. The header floats
 * over it (see DARK_HERO_PAGES in header.tsx).
 */
export function PageHero({
  eyebrow,
  meta,
  title,
  intro,
  aside,
}: {
  eyebrow: string;
  meta?: string;
  title: string;
  intro?: string;
  aside?: React.ReactNode;
}) {
  return (
    <section className="dark grain relative isolate -mt-16 overflow-hidden bg-background text-foreground md:-mt-20">
      <div className="container-site pt-28 pb-14 md:pt-36 md:pb-20">
        <FadeIn delay={0.05} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-border pb-5">
          <span className="label">{eyebrow}</span>
          {meta && <span className="label text-foreground/70">{meta}</span>}
        </FadeIn>

        <div className="pt-20 md:pt-32">
          <Headline
            text={title}
            className="max-w-[16ch] text-[clamp(3.25rem,13vw,9.5rem)] leading-[0.9] tracking-[-0.04em] md:text-[clamp(3.5rem,9vw,9.5rem)]"
          />
        </div>

        {(intro || aside) && (
          <div className="mt-12 grid items-end gap-10 md:mt-16 md:grid-cols-12">
            {intro && (
              <FadeIn delay={0.5} className="md:col-span-6">
                <p className="font-serif text-xl leading-snug text-foreground/80 italic md:text-2xl">{intro}</p>
              </FadeIn>
            )}
            {aside && (
              <FadeIn delay={0.6} className="md:col-span-5 md:col-start-8">
                {aside}
              </FadeIn>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/** Row of big numbers for a hero's aside. */
export function HeroStats({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-3 gap-4 border-t border-border pt-5">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
          <dt className="label text-muted-foreground">{s.label}</dt>
          <dd className="font-serif text-4xl leading-none tracking-tight md:text-5xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
