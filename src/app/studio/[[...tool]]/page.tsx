import { connection } from "next/server";
import { NextStudio } from "next-sanity/studio";
import { Suspense } from "react";

import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

/**
 * Marks /studio as rendered on request. The Studio is a client-side app, so
 * nothing is lost by not prerendering it, and its metadata no longer blocks
 * the build.
 */
async function RenderOnRequest() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <Suspense>
        <RenderOnRequest />
      </Suspense>
      <NextStudio config={config} />
    </>
  );
}
