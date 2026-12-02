import type { ComponentProps } from "react";

type SanityVideoProps = Omit<ComponentProps<"video">, "src"> & {
  /** Resolved asset, e.g. from GROQ: "video": video.asset->{url, mimeType} */
  asset: { url: string; mimeType?: string } | null | undefined;
  poster?: string;
};

/** Plays a video file stored in Sanity Assets. */
export function SanityVideo({ asset, ...props }: SanityVideoProps) {
  if (!asset?.url) return null;
  return (
    <video playsInline preload="metadata" {...props}>
      <source src={asset.url} type={asset.mimeType ?? "video/mp4"} />
    </video>
  );
}
