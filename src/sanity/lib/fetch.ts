import { cacheLife } from "next/cache";
import type { QueryParams } from "next-sanity";

import { client } from "./client";

/**
 * Cached Sanity fetch. Content is refreshed in the background about once a
 * minute, so published edits in the Studio show up on the site within ~1 min.
 *
 * Returns null if Sanity can't be reached, so pages can show a fallback.
 */
export async function sanityFetch<T>({
  query,
  params = {},
}: {
  query: string;
  params?: QueryParams;
}): Promise<T | null> {
  "use cache";
  cacheLife("minutes");
  try {
    return await client.fetch<T>(query, params);
  } catch (err) {
    console.warn(`[sanity] fetch failed: ${(err as Error).message}`);
    return null;
  }
}
