import type { PortableTextBlock } from "next-sanity";

export type SanityImg = {
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
  hotspot?: { x: number; y: number };
  /** Tiny blurred base64 preview from Sanity, shown while the image loads. */
  lqip?: string | null;
};

export type VideoAsset = { url: string; mimeType?: string } | null;

export type SocialLink = { _key?: string; platform?: string; url?: string };

export type BrandLogo = {
  _key: string;
  name: string;
  url?: string;
  logo?: { url: string; width?: number; height?: number } | null;
};

export type Settings = {
  title?: string;
  description?: string;
  email?: string;
  phone?: string;
  address?: string;
  socialLinks?: SocialLink[];
  heroHeading?: string;
  heroSubheading?: string;
  heroImage?: SanityImg;
  heroVideo?: VideoAsset;
  introImage?: SanityImg;
  introVideo?: VideoAsset;
} | null;

export type Profile = {
  name?: string;
  role?: string;
  shortBio?: string;
  bio?: PortableTextBlock[];
  highlights?: { _key: string; value?: string; label?: string }[];
  experience?: { _key: string; title?: string; items?: string[] }[];
  location?: string;
  availability?: string;
  workingStyle?: string;
  languages?: string[];
  equipment?: string[];
  software?: string[];
  onCamera?: string;
  brandLogos?: BrandLogo[];
  portrait?: SanityImg;
  introVideo?: VideoAsset;
} | null;

export type Category = {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  coverImage?: SanityImg;
  projectCount?: number;
};

export type CategoryRef = { title: string; slug: string };

export type Project = {
  _id: string;
  title: string;
  slug: string;
  summary?: string;
  completedAt?: string;
  featured?: boolean;
  client?: string;
  role?: string;
  duration?: string;
  orientation?: "landscape" | "portrait";
  hasVideo?: boolean;
  /** Included by PROJECTS_QUERY and PROJECT_QUERY for in-place playback. */
  video?: VideoAsset;
  coverImage?: SanityImg;
  categories?: CategoryRef[] | null;
};

export type ProjectDetail = Project & {
  requirement?: string;
  equipment?: string[];
  deliverable?: string;
  location?: string;
  description?: PortableTextBlock[];
  gallery?: (SanityImg & { _key: string })[];
  videos?: { _id: string; title: string; thumbnail?: SanityImg; file?: VideoAsset }[] | null;
  related?: Project[];
};
