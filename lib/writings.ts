// Registry of published writings. The sitemap, RSS feed, llms.txt and
// structured data read from here. Add a new entry when you publish a post.

export interface Writing {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-07-10" */
  datePublished: string;
  /** ISO date; defaults to datePublished */
  dateModified?: string;
}

export const writings: Writing[] = [
  {
    slug: "my-gift-my-curse",
    title: "This is my gift, My curse..",
    description:
      "A mini story by Devadath S about a habit of taking things apart. Toys, robots, jobs, my entire life, and how breaking things became the way I figure them out.",
    datePublished: "2026-07-10",
  },
];

export function writingPath(slug: string): string {
  return `/writings/${slug}`;
}

export function getWriting(slug: string): Writing {
  const w = writings.find((x) => x.slug === slug);
  if (!w) throw new Error(`Unknown writing: ${slug}`);
  return w;
}
