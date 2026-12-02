"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImg, VideoAsset } from "@/sanity/types";

import { SanityImage } from "./sanity-image";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Click-to-play video.
 * - Nothing but the cover image loads until the visitor presses play.
 * - Sound and scrubbing are left to the visitor (native controls).
 * - Portrait (9:16) players are capped to the viewport height; landscape is 16:9.
 */
export function VideoPlayer({
  video,
  cover,
  title,
  duration,
  orientation = "landscape",
  autoStart = false,
  className,
}: {
  video: VideoAsset;
  cover?: SanityImg;
  title: string;
  duration?: string;
  orientation?: "landscape" | "portrait";
  /** Start playing immediately (when the visitor already pressed play elsewhere). */
  autoStart?: boolean;
  className?: string;
}) {
  const [playing, setPlaying] = useState(autoStart);
  const ref = useRef<HTMLVideoElement>(null);
  const portrait = orientation === "portrait";
  const poster = cover?.asset
    ? urlFor(cover).width(portrait ? 1080 : 1920).height(portrait ? 1920 : 1080).url()
    : undefined;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-midnight",
        portrait
          ? "mx-auto aspect-[9/16] w-full max-w-[min(100%,calc(85svh*9/16))]"
          : "aspect-video w-full",
        className,
      )}
    >
      {playing && video?.url ? (
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full bg-midnight object-contain"
          controls
          autoPlay
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={title}
        >
          <source src={video.url} type={video.mimeType ?? "video/mp4"} />
        </video>
      ) : (
        <button
          type="button"
          disabled={!video?.url}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer disabled:cursor-default"
          aria-label={video?.url ? `Play ${title}` : `${title} (video coming soon)`}
        >
          {cover?.asset && (
            <SanityImage
              image={cover}
              alt=""
              width={portrait ? 1080 : 1920}
              height={portrait ? 1920 : 1080}
              sizes={portrait ? "(min-width: 768px) 50vw, 100vw" : "100vw"}
              priority
              className="h-full w-full object-cover transition-transform duration-[1.4s] ease-editorial group-hover:scale-[1.02]"
            />
          )}
          <span className="absolute inset-0 bg-midnight/25 transition-colors duration-500 group-hover:bg-midnight/10" />

          <AnimatePresence>
            {video?.url ? (
              <motion.span
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-ivory"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <span className="flex size-20 items-center justify-center rounded-full bg-ivory text-midnight transition-transform duration-500 ease-editorial group-hover:scale-110 md:size-24">
                  <svg viewBox="0 0 24 24" className="ml-1 size-6 md:size-7" aria-hidden>
                    <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
                  </svg>
                </span>
                <span className="label">Play{duration ? ` · ${duration}` : ""}</span>
              </motion.span>
            ) : (
              <span className="label absolute bottom-5 left-5 text-ivory/80">Video coming soon</span>
            )}
          </AnimatePresence>
        </button>
      )}
    </div>
  );
}
