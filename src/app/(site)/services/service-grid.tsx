import Link from "next/link";

import { FadeIn } from "@/components/motion/reveal";
import { SanityImage } from "@/components/sanity/sanity-image";
import { cn } from "@/lib/utils";
import type { Category } from "@/sanity/types";

/**
 * The services as a grid of numbered tiles. A tile links to Our Work (filtered
 * to that category) only when the category has published projects; those
 * tiles fill with gold, or reveal their cover image, on hover.
 */
export function ServiceGrid({ categories }: { categories: Category[] }) {
  return (
    <ol className="grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c, i) => {
        const count = c.projectCount ?? 0;
        const linked = count > 0;
        const image = Boolean(c.coverImage?.asset);
        const hoverText = image ? "group-hover:text-ivory" : "group-hover:text-midnight";

        const body = (
          <>
            {linked &&
              (image ? (
                <span aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-editorial group-hover:opacity-100">
                  <SanityImage
                    image={c.coverImage!}
                    alt=""
                    width={900}
                    height={900}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full scale-105 object-cover transition-transform duration-[1.4s] ease-editorial group-hover:scale-100"
                  />
                  <span className="absolute inset-0 bg-midnight/55" />
                </span>
              ) : (
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-editorial group-hover:scale-y-100"
                />
              ))}

            <span className={cn("relative flex items-start justify-between transition-colors duration-300", linked && hoverText)}>
              <span className="label tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
              {linked && (
                <span className="label opacity-60">
                  {count} {count === 1 ? "project" : "projects"}
                </span>
              )}
            </span>

            <span className={cn("relative transition-colors duration-300", linked && hoverText)}>
              <span className="block font-serif text-[clamp(1.875rem,3vw,2.75rem)] leading-[1.02] tracking-[-0.02em]">
                {c.title}
              </span>
              {c.description && (
                <span className="mt-3 line-clamp-3 block text-sm leading-relaxed opacity-70">{c.description}</span>
              )}
              {linked && (
                <span className="label mt-5 flex items-center gap-2 opacity-60 transition-opacity duration-500 group-hover:opacity-100">
                  See the work
                  <span aria-hidden className="transition-transform duration-500 ease-editorial group-hover:translate-x-1">
                    →
                  </span>
                </span>
              )}
            </span>
          </>
        );

        const tile = "relative flex h-full min-h-[8.5rem] flex-col justify-between gap-6 overflow-hidden p-5 sm:min-h-[15rem] sm:p-6 md:min-h-[20rem] md:p-8";

        return (
          <li key={c._id} className="border-r border-b border-border">
            <FadeIn y={12} delay={(i % 3) * 0.06} className="h-full">
              {linked ? (
                <Link href={`/our-work?category=${c.slug}`} className={cn("group", tile)}>
                  {body}
                </Link>
              ) : (
                <div className={tile}>{body}</div>
              )}
            </FadeIn>
          </li>
        );
      })}
    </ol>
  );
}
