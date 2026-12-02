"use client";

import Link from "next/link";

import { VideoPlayer } from "@/components/sanity/video-player";
import { buttonVariants } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import type { Project } from "@/sanity/types";

/** Plays a project's film in a modal, without leaving the grid. Loaded on demand. */
export default function ProjectPlayer({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const portrait = project?.orientation === "portrait";
  return (
    <Modal
      open={!!project}
      onOpenChange={(open) => !open && onClose()}
      title={project?.title ?? ""}
      description={[project?.categories?.[0]?.title, project?.duration].filter(Boolean).join(" · ") || undefined}
      // Landscape films: never taller than the screen (e.g. a phone turned sideways).
      className={portrait ? "w-[min(94vw,26rem)]" : "w-[min(94vw,70rem,calc((100svh-9rem)*16/9))]"}
    >
      {project && (
        <>
          <VideoPlayer
            video={project.video ?? null}
            cover={project.coverImage}
            title={project.title}
            duration={project.duration}
            orientation={project.orientation}
            autoStart
          />
          <div className="mt-5 flex justify-end">
            <Link href={`/our-work/${project.slug}`} className={buttonVariants({ variant: "line", size: "sm" })}>
              Project details →
            </Link>
          </div>
        </>
      )}
    </Modal>
  );
}
