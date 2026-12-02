"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { BackgroundVideo } from "@/components/sanity/background-video";
import { SanityImage } from "@/components/sanity/sanity-image";
import { Wordmark } from "@/components/site/wordmark";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImg, VideoAsset } from "@/sanity/types";

import { INTRO_KEY } from "./intro-bootstrap";

// Only needed while the intro plays, so returning visitors never download it.
const FilmBackdrop = dynamic(() => import("./film-backdrop").then((m) => m.FilmBackdrop), { ssr: false });
const Letterbox = dynamic(() => import("./film-backdrop").then((m) => m.Letterbox), { ssr: false });

/*
 * "The Cut" — the welcome intro, told as an edit.
 *
 * play   → a timeline builds (V1 clips, A1 waveform) and a gold playhead scrubs
 *          across; at every clip boundary the viewer hard-cuts to the next word
 * brand  → the playhead reaches the end: the viewer cuts to the brand name
 * open   → a razor line slices the frame down the middle and the halves part
 * done   → the overlay is removed
 */
type Phase = "play" | "brand" | "open" | "done";

const EASE = [0.22, 1, 0.36, 1] as const;
const CURTAIN = [0.76, 0, 0.24, 1] as const;

// Timing (seconds)
const SCRUB_START = 0.7;
const SCRUB = 2.3;
const BRAND_HOLD = 0.95;
const OPEN = 1.05;

const noop = () => () => {};
const readSeen = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return true;
  }
};

/** Splits the tagline into cuts, keeping short words with the one before ("Tells a"). */
function toCuts(tagline: string) {
  const out: string[] = [];
  for (const w of tagline.trim().split(/\s+/)) {
    if (out.length && w.replace(/\W/g, "").length <= 2) out[out.length - 1] += ` ${w}`;
    else out.push(w);
  }
  return out;
}

/** Clip positions along V1; deterministic so server and client agree. */
function clipShape(n: number) {
  const raw = Array.from({ length: n }, (_, i) => 0.9 + ((i * 37) % 7) / 10);
  const total = raw.reduce((a, b) => a + b, 0);
  let x = 0;
  return raw.map((r) => {
    const clip = { start: x / total, width: r / total };
    x += r;
    return clip;
  });
}

const WAVE = Array.from({ length: 96 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.62) * Math.cos(i * 0.21) + 0.35 * Math.sin(i * 1.7));
  return Math.round((0.18 + Math.min(1, v) * 0.82) * 100) / 100;
});

function Waveform({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 96 20" preserveAspectRatio="none" className={`absolute inset-0 h-full w-full ${className}`} aria-hidden>
      {WAVE.map((h, i) => (
        <rect key={i} x={i + 0.2} y={+(10 - h * 9).toFixed(2)} width={0.6} height={+(h * 18).toFixed(2)} rx={0.3} />
      ))}
    </svg>
  );
}

/** Real photo/footage behind the edit, if one is set in Site Settings. */
function RealBackground({ image, video }: { image?: SanityImg; video?: VideoAsset }) {
  if (!video?.url && !image?.asset) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      initial={{ scale: 1.08, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 4, ease: EASE, opacity: { duration: 1.2 } }}
    >
      {video?.url ? (
        <BackgroundVideo
          video={video}
          poster={image?.asset ? urlFor(image).width(1920).height(1200).fit("crop").url() : undefined}
        />
      ) : (
        <SanityImage
          image={image!}
          alt=""
          width={2400}
          height={1500}
          sizes="100vw"
          priority
          className="h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-midnight/75" />
    </motion.div>
  );
}

export function WelcomeIntro({
  brand,
  director,
  tagline = "Every Frame Tells a Story.",
  backgroundImage,
  backgroundVideo,
  children,
}: {
  brand: string;
  director: string;
  tagline?: string;
  location?: string;
  backgroundImage?: SanityImg;
  backgroundVideo?: VideoAsset;
  children: React.ReactNode;
}) {
  const seen = useSyncExternalStore(noop, readSeen, () => false);
  const [phase, setPhase] = useState<Phase>("play");
  const [cut, setCut] = useState(-1);
  const phaseRef = useRef<Phase>("play");
  const timers = useRef<number[]>([]);

  const cuts = toCuts(tagline);
  const clips = clipShape(cuts.length);
  const active = !seen && phase !== "done";

  const go = useCallback((p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  }, []);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode: the intro may show again, which is fine */
    }
    go("done");
  }, [go]);

  const open = useCallback(() => {
    if (phaseRef.current === "open" || phaseRef.current === "done") return;
    go("open");
    timers.current.push(window.setTimeout(finish, OPEN * 1000 + 250));
  }, [finish, go]);

  // The edit: cut on every clip boundary, then the brand, then the razor.
  const cutCount = cuts.length;
  useEffect(() => {
    if (seen) return;
    const t = timers.current;
    const ms = (s: number) => Math.round(s * 1000);
    clipShape(cutCount).forEach((c, i) =>
      t.push(window.setTimeout(() => setCut(i), ms(SCRUB_START + c.start * SCRUB))),
    );
    t.push(window.setTimeout(() => phaseRef.current === "play" && go("brand"), ms(SCRUB_START + SCRUB + 0.1)));
    t.push(window.setTimeout(open, ms(SCRUB_START + SCRUB + 0.1 + BRAND_HOLD)));
    return () => t.forEach(clearTimeout);
  }, [seen, go, open, cutCount]);

  // While the intro is up: hold the page still, make everything behind it
  // unreachable (inert) so Tab stays in the intro, move focus to "Skip intro",
  // and listen for Esc. When it ends, focus moves to the main content.
  const skipRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const main = document.getElementById("main");
    const pageSections = main
      ? [...main.children].filter((el): el is HTMLElement => el instanceof HTMLElement && !el.classList.contains("cbd-intro"))
      : [contentRef.current];
    const behind = [
      ...pageSections,
      document.querySelector("header"),
      document.querySelector("footer"),
      document.querySelector<HTMLElement>('a[href="#main"]'),
    ].filter((el): el is HTMLElement => !!el);
    behind.forEach((el) => el.setAttribute("inert", ""));
    skipRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && open();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      behind.forEach((el) => el.removeAttribute("inert"));
      document.getElementById("main")?.focus({ preventScroll: true });
    };
  }, [active, open]);

  // Re-mount the page content as the frame opens, so its own entrance plays on cue.
  const contentKey = seen || phase === "open" || phase === "done" ? "after" : "before";
  const opening = phase === "open";
  const last = cuts.length - 1;

  return (
    <>
      <div key={contentKey} ref={contentRef}>
        {children}
      </div>

      {active && (
        <div
          className="cbd-intro fixed inset-0 z-100 h-svh overflow-hidden text-ivory"
          role="dialog"
          aria-modal="true"
          aria-label={`${brand}: ${tagline}`}
          onClick={open}
        >
          {/* The two halves of the frame, parted by the final cut. */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-midnight"
            animate={{ x: opening ? "-100%" : "0%" }}
            transition={{ duration: OPEN, delay: 0.18, ease: CURTAIN }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-midnight"
            animate={{ x: opening ? "100%" : "0%" }}
            transition={{ duration: OPEN, delay: 0.18, ease: CURTAIN }}
          />

          <motion.div
            className="grain absolute inset-0 flex flex-col"
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.25 }}
          >
            <RealBackground image={backgroundImage} video={backgroundVideo} />
            <FilmBackdrop cut={cut} flash={phase === "brand" ? "brand" : cut} />
            <Letterbox />

            {/* Top line */}
            <motion.div
              className="relative flex items-center justify-between px-5 pt-5 md:px-10 md:pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span aria-hidden className="text-[0.6875rem] font-medium tracking-[0.28em] text-ivory/55 tabular-nums uppercase">
                {phase === "brand" ? "Final cut" : cut >= 0 ? `Cut ${String(cut + 1).padStart(2, "0")}` : "Edit"}
              </span>
              <button
                ref={skipRef}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  open();
                }}
                className="-mr-3 flex h-11 items-center px-3 text-[0.6875rem] font-medium tracking-[0.24em] text-ivory/75 uppercase transition-colors hover:text-ivory"
              >
                Skip intro
              </button>
            </motion.div>

            {/* Viewer: hard cuts between words, then the brand. Visual only; the dialog's label carries the text. */}
            <div aria-hidden className="relative flex flex-1 items-center justify-center px-5 text-center">
              <AnimatePresence mode="popLayout" initial={false}>
                {phase === "brand" || phase === "open" ? (
                  <motion.div
                    key="brand"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 0 }, scale: { duration: 0.9, ease: EASE } }}
                  >
                    <motion.div
                      className="mx-auto mb-7 w-fit"
                      initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ duration: 0.8, ease: EASE }}
                    >
                      <Image
                        src="/brand/mark.webp"
                        alt=""
                        unoptimized
                        width={112}
                        height={112}
                        priority
                        className="size-20 rounded-full shadow-[0_0_60px_rgb(255_201_0/0.25)] md:size-28"
                      />
                    </motion.div>
                    <p className="text-[0.6875rem] font-medium tracking-[0.32em] text-ivory/55 uppercase">
                      Shot &amp; edited by {director}
                    </p>
                    <p className="mt-6">
                      <Wordmark
                        name={brand}
                        goldTail
                        className="text-[clamp(2rem,8.5vw,7.5rem)] leading-none tracking-[0.08em]"
                      />
                    </p>
                  </motion.div>
                ) : cut >= 0 ? (
                  <motion.p
                    key={cut}
                    className={`font-serif text-[clamp(3.75rem,15vw,13rem)] leading-[0.9] tracking-[-0.045em] ${cut === last ? "text-gold italic" : ""}`}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 0 }, scale: { duration: 0.8, ease: EASE } }}
                  >
                    {cuts[cut]}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Timeline (visual only) */}
            <motion.div
              aria-hidden
              className="relative mx-auto mb-[max(1.75rem,env(safe-area-inset-bottom))] w-[min(90vw,58rem)]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: phase === "brand" ? 0.35 : 1, y: 0 }}
              transition={{ duration: 0.7, delay: phase === "brand" ? 0 : 0.15, ease: EASE }}
            >
              <div className="grid grid-cols-[2rem_1fr] gap-x-3 gap-y-2 md:grid-cols-[2.5rem_1fr]">
                {/* Ruler */}
                <span />
                <div className="relative h-3">
                  {Array.from({ length: 21 }, (_, i) => (
                    <motion.span
                      key={i}
                      className={`absolute bottom-0 w-px origin-bottom bg-ivory/25 ${i % 5 === 0 ? "h-3" : "h-1.5"}`}
                      style={{ left: `${i * 5}%` }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.4, delay: 0.1 + i * 0.012 }}
                    />
                  ))}
                </div>

                {/* V1: one clip per word */}
                <span className="self-center text-[0.625rem] font-medium tracking-[0.2em] text-ivory/45">V1</span>
                <div className="relative h-9 md:h-11">
                  {clips.map((c, i) => (
                    <motion.div
                      key={i}
                      className={`absolute inset-y-0 origin-left overflow-hidden rounded-[3px] border transition-colors duration-200 ${
                        i === cut && phase === "play"
                          ? "border-gold bg-gold text-midnight"
                          : i < cut || phase === "brand"
                            ? "border-ivory/25 bg-ivory/15 text-ivory/80"
                            : "border-ivory/15 bg-ivory/5 text-ivory/45"
                      }`}
                      style={{ left: `calc(${c.start * 100}% + 1px)`, width: `calc(${c.width * 100}% - 2px)` }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: EASE }}
                    >
                      <span className="absolute top-1.5 left-2 truncate text-[0.6rem] font-medium tracking-[0.12em] uppercase md:text-[0.65rem]">
                        {cuts[i]}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* A1: waveform; the played part turns gold */}
                <span className="self-center text-[0.625rem] font-medium tracking-[0.2em] text-ivory/45">A1</span>
                <motion.div
                  className="relative h-7 md:h-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                >
                  <Waveform className="fill-ivory/20" />
                  <motion.div
                    className="absolute inset-0"
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={{ clipPath: "inset(0 0% 0 0)" }}
                    transition={{ duration: SCRUB, delay: SCRUB_START, ease: "linear" }}
                  >
                    <Waveform className="fill-gold/70" />
                  </motion.div>
                </motion.div>
              </div>

              {/* Playhead, over the tracks */}
              <div className="pointer-events-none absolute inset-y-0 right-0 left-[2.75rem] md:left-[3.25rem]">
                <motion.div
                  className="absolute -inset-y-2 w-px bg-gold"
                  initial={{ left: "0%", opacity: 0 }}
                  animate={{ left: "100%", opacity: 1 }}
                  transition={{
                    left: { duration: SCRUB, delay: SCRUB_START, ease: "linear" },
                    opacity: { duration: 0.3, delay: SCRUB_START - 0.2 },
                  }}
                >
                  <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 bg-gold" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* The final cut: a razor line down the middle, just before the halves part. */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gold"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={opening ? { scaleY: [0, 1, 1], opacity: [1, 1, 0] } : { scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.6, times: [0, 0.35, 1], ease: EASE }}
          />
        </div>
      )}
    </>
  );
}
