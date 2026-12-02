import { Skeleton } from "@/components/ui/skeleton";

/** Shown instantly while a page's content loads: hero band + a grid of tiles. */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading">
      <section className="dark -mt-16 bg-background md:-mt-20">
        <div className="container-site pt-28 pb-16 md:pt-36 md:pb-20">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="mt-20 h-[clamp(3rem,9vw,8rem)] w-[min(80%,48rem)] md:mt-32" />
          <Skeleton className="mt-4 h-[clamp(3rem,9vw,8rem)] w-[min(60%,36rem)]" />
        </div>
      </section>
      <section className="container-site grid gap-6 py-20 md:grid-cols-3 md:py-28">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i}>
            <Skeleton className="aspect-4/5 w-full" />
            <Skeleton className="mt-4 h-6 w-2/3" />
            <Skeleton className="mt-2 h-3 w-1/3" />
          </div>
        ))}
      </section>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
