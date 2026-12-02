import { Skeleton } from "@/components/ui/skeleton";

/** Shown while a project page loads: breadcrumb, title and the player frame. */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading project" className="container-site pt-12 pb-24 md:pt-20">
      <Skeleton className="h-3 w-56" />
      <Skeleton className="mt-10 h-[clamp(2.75rem,7vw,6.5rem)] w-[min(85%,44rem)]" />
      <Skeleton className="mt-6 h-5 w-[min(70%,32rem)]" />
      <Skeleton className="mt-12 aspect-video w-full" />
      <div className="mt-12 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="border-t border-border py-5">
            <Skeleton className="h-2.5 w-20" />
            <Skeleton className="mt-3 h-6 w-3/4" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
