// Single source of truth for identity, URLs and profile links.
// Everything that mentions the site owner (metadata, structured data,
// sitemap, RSS, llms.txt, OG images) reads from here so it can't drift.

export const SITE_URL = "https://devadath.dev";

export const PERSON_NAME = "Devadath S";
export const FIRST_NAME = "Devadath";

export const X_HANDLE = "@Dev_devadath";

export const EMAIL = "devadaths3@gmail.com";

// Your own words from the homepage, reused as the site-wide description.
export const TAGLINE = "Building software, AI & machines that think";
export const SITE_DESCRIPTION =
  "I'm Devadath S. I spend my time building software, AI, and machines that can think. I learn by building n' breaking things, and ship AI systems, robots and small products.";

export const SAME_AS = [
  "https://www.linkedin.com/in/dev-devadath",
  "https://github.com/Dev-devadath",
  "https://x.com/Dev_devadath",
  "https://instagram.com/dev.devadath",
];

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const AVATAR_URL = `${SITE_URL}/avatar-square.jpg`;

export function absoluteUrl(path: string): string {
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
