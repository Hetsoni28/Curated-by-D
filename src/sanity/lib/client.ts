import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Next.js caching ("use cache" + cacheTag) handles freshness, so read from the CDN.
  useCdn: true,
});
