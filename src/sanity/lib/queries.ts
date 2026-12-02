import { defineQuery } from "next-sanity";

/** Image fields: asset ref + crop/hotspot, alt text and Sanity's blurred preview (LQIP). */
const image = `{..., alt, "lqip": asset->metadata.lqip}`;

/** Fields shared by every project card. */
const projectCard = `
  _id, title, "slug": slug.current, summary, completedAt, featured,
  client, role, duration, orientation,
  "hasVideo": defined(video.asset),
  coverImage${image},
  "categories": categories[]->{title, "slug": slug.current}
`;

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  title, description, logo, email, phone, address, socialLinks,
  heroHeading, heroSubheading,
  heroImage${image},
  "heroVideo": heroVideo.asset->{url, mimeType},
  introImage${image},
  "introVideo": introVideo.asset->{url, mimeType}
}`);

export const PROFILE_QUERY = defineQuery(`*[_id == "profile"][0]{
  name, role, shortBio, bio, highlights,
  location, availability, workingStyle, languages, equipment, software, onCamera,
  experience[]{_key, title, items},
  brandLogos[]{_key, name, url, "logo": logo.asset->{url, "width": metadata.dimensions.width, "height": metadata.dimensions.height}},
  portrait${image},
  "introVideo": introVideo.asset->{url, mimeType}
}`);

export const CATEGORIES_QUERY = defineQuery(`*[_type == "category"] | order(order asc){
  _id, title, "slug": slug.current, description, coverImage${image},
  "projectCount": count(*[_type == "project" && defined(slug.current) && ^._id in categories[]._ref])
}`);

/** Featured projects first, then newest. */
export const PROJECTS_QUERY = defineQuery(`*[_type == "project" && defined(slug.current)]
  | order(featured desc, completedAt desc, _createdAt desc){
    ${projectCard},
    // URL only (a few bytes); the file loads when Play is pressed.
    "video": video.asset->{url, mimeType}
  }`);

export const FEATURED_PROJECTS_QUERY = defineQuery(`*[_type == "project" && featured == true && defined(slug.current)]
  | order(completedAt desc, _createdAt desc)[0...6]{${projectCard}}`);

export const PROJECT_SLUGS_QUERY = defineQuery(
  `*[_type == "project" && defined(slug.current)].slug.current`,
);

export const PROJECT_QUERY = defineQuery(`*[_type == "project" && slug.current == $slug][0]{
  ${projectCard},
  requirement, equipment, deliverable, location, description,
  "video": video.asset->{url, mimeType},
  gallery[]${image},
  "videos": videos[]->{
    _id, title, thumbnail${image},
    "file": file.asset->{url, mimeType}
  },
  "related": *[_type == "project" && _id != ^._id && defined(slug.current)
    && count((categories[]._ref)[@ in ^.^.categories[]._ref]) > 0]
    | order(featured desc, completedAt desc)[0...3]{${projectCard}}
}`);

export const VIDEOS_QUERY = defineQuery(`*[_type == "video"] | order(_createdAt desc){
  _id, title, description, featured, thumbnail${image},
  "file": file.asset->{url, mimeType},
  "category": category->{title, "slug": slug.current}
}`);

export const GALLERIES_QUERY = defineQuery(`*[_type == "gallery"] | order(_createdAt desc){
  _id, title, "slug": slug.current, description,
  "cover": photos[0]${image},
  "count": count(photos),
  "category": category->{title, "slug": slug.current}
}`);

export const GALLERY_QUERY = defineQuery(`*[_type == "gallery" && slug.current == $slug][0]{
  _id, title, description, photos[]{..., asset, alt, caption}
}`);
