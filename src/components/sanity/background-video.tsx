"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import type { VideoAsset } from "@/sanity/types";

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** True when we shouldn't spend the visitor's data/battery on a decorative video. */
function shouldSkipVideo() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (conn?.saveData) return true;
  if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) return true;
  return false;
}

// requestIdleCallback isn't in every browser (e.g. older Safari); fall back to a short timeout.
const hasIdle = () => typeof window.requestIdleCallback === "function";
const onIdle = (fn: () => void) => (hasIdle() ? window.requestIdleCallback(fn, { timeout: 2500 }) : window.setTimeout(fn, 800));
const cancelIdle = (id: number) => (hasIdle() ? window.cancelIdleCallback(id) : window.clearTimeout(id));

/**
 * Muted, looping background video that never loads with the page.
 * The file is only requested once the page has loaded and the browser is idle,
 * the video is on screen, and the visitor isn't on Data Saver / 2G / reduced
 * motion. It pauses when scrolled away. Until then the poster shows.
 */
export function BackgroundVideo({
  video,
  poster,
  focus,
  className,
}: {
  video: VideoAsset;
  poster?: string;
  /** CSS object-position, e.g. from the poster image's hotspot, so phones crop around the subject. */
  focus?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  // Decide when to attach the source.
  useEffect(() => {
    const el = ref.current;
    if (!el || !video?.url || shouldSkipVideo()) return;

    let cancelled = false;
    let idleId: number | undefined;
    let onLoad: (() => void) | undefined;
    const attach = () => !cancelled && setSrc(video.url);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const whenIdle = () => {
          idleId = onIdle(attach);
        };
        if (document.readyState === "complete") whenIdle();
        else {
          onLoad = whenIdle;
          window.addEventListener("load", onLoad, { once: true });
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      if (onLoad) window.removeEventListener("load", onLoad);
      if (idleId !== undefined) cancelIdle(idleId);
    };
  }, [video?.url]);

  // Play only while visible, once a source is attached.
  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={cn("h-full w-full object-cover", className)}
      src={src ?? undefined}
      poster={poster}
      style={focus ? { objectPosition: focus } : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
    />
  );
}
