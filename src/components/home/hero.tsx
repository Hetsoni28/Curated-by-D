"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

import { FadeIn } from "@/components/motion/reveal";
import { SanityImage } from "@/components/sanity/sanity-image";
import { SanityVideo } from "@/components/sanity/sanity-video";
import type { SanityImg, VideoAsset } from "@/sanity/types";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Headline words rise in one by one; the last word is set in gold italic. */
export function Headline({
  text,
  className = "text-[clamp(3.75rem,17vw,13.5rem)] leading-[0.86] tracking-[-0.045em] md:text-[clamp(3.5rem,12.5vw,13.5rem)]",
}: {
  text: string;
  className?: string;
}) {
  const words = text.trim().split(/\s+/);
  // Break after the first half so the line lengths stay balanced at display size.
  const breakAt = Math.floor(words.length / 2);
  return (
    <h1 aria-label={text} className={className}>
      <motion.span
        aria-hidden
        initial="hidden"
        animate="shown"
        transition={{ staggerChildren: 0.07, delayChildren: 0.25 }}
      >
        {words.map((word, i) => {
          const last = i === words.length - 1;
          return (
            <span key={i}>
              {i === breakAt && <br className="hidden sm:block" />}
              <span className="-mb-[0.2em] inline-block overflow-hidden pr-[0.06em] pb-[0.2em] align-bottom">
                <motion.span
                  className={`inline-block ${last ? "text-gold italic" : ""}`}
                  variants={{
                    hidden: { y: "105%" },
                    shown: { y: "0%", transition: { duration: 1.1, ease: EASE } },
                  }}
                >
                  {word}
                </motion.span>
              </span>{" "}
            </span>
          );
        })}
      </motion.span>
    </h1>
  );
}

export function Hero({
  brand,
  tagline,
  subheading,
  disciplines,
  location,
  availability,
  video,
  image,
}: {
  brand: string;
  tagline: string;
  subheading?: string;
  disciplines: string;
  location?: string;
  availability?: string;
  video?: VideoAsset;
  image?: SanityImg;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  return (
    <section
      ref={ref}
      className="dark grain relative isolate -mt-16 flex min-h-svh flex-col overflow-hidden bg-background text-foreground md:-mt-20"
    >
      {/* Background footage, if any, under a scrim that keeps the type legible. */}
      <div className="absolute inset-0 -z-10">
        {video?.url ? (
          <SanityVideo asset={video} autoPlay muted loop aria-hidden className="h-full w-full object-cover" />
        ) : image?.asset ? (
          <SanityImage
            image={image}
            alt=""
            width={2400}
            height={1350}
            sizes="100vw"
            priority
            className="h-full w-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/60 via-midnight/30 to-midnight" />
      </div>

      <motion.div style={{ y, opacity: fade }} className="container-site flex flex-1 flex-col pt-28 pb-10 md:pt-36 md:pb-14">
        {/* Slate line */}
        <FadeIn delay={0.1} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-border pb-5">
          <span className="label">{disciplines}</span>
          {(location || availability) && (
            <span className="label text-foreground/70">
              {[location, availability].filter(Boolean).join(" — ")}
            </span>
          )}
        </FadeIn>

        <div className="flex flex-1 flex-col justify-center py-14 md:py-10">
          <FadeIn delay={0.15} className="mb-8 flex items-center gap-4 md:mb-10">
            <span className="rule w-10 text-gold" />
            <span className="label tracking-[0.32em]">{brand}</span>
          </FadeIn>
          <Headline text={tagline} />
        </div>

        <div className="grid items-end gap-8 md:grid-cols-12">
          <FadeIn delay={0.7} className="md:col-span-5">
            {subheading && (
              <p className="font-serif text-xl leading-snug text-foreground/80 italic md:text-2xl">{subheading}</p>
            )}
          </FadeIn>
          <FadeIn delay={0.8} className="flex items-center gap-8 md:col-span-7 md:justify-end">
            <Link
              href="/our-work"
              className="group inline-flex h-14 items-center gap-4 bg-gold pr-6 pl-7 text-sm font-medium tracking-wide text-midnight transition-colors duration-500 hover:bg-ivory md:h-16 md:pr-7 md:pl-8"
            >
              Explore Work
              <span aria-hidden className="transition-transform duration-500 ease-editorial group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </FadeIn>
        </div>
      </motion.div>
    </section>
  );
}
