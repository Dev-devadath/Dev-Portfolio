import type { MetadataRoute } from "next";
import { fetchAllRepos } from "@/lib/github-api";
import { writings, writingPath } from "@/lib/writings";
import { absoluteUrl } from "@/lib/site";
import { projectStories } from "./projects/[slug]/stories";

export const revalidate = 3600;

// Real last-modified dates only. Bump these when you change a page's
// content, otherwise Google learns to ignore lastmod.
const STATIC_PAGES: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: "2026-12-10" },
  { path: "/writings", lastModified: "2026-12-10" },
  { path: "/features", lastModified: "2026-12-10" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const repos = await fetchAllRepos().catch(() => []);

  const latestRepoUpdate = repos
    .map((r) => r.updatedAt)
    .sort()
    .at(-1);

  return [
    ...STATIC_PAGES.map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: new Date(p.lastModified),
    })),
    {
      url: absoluteUrl("/projects"),
      lastModified: new Date(latestRepoUpdate ?? "2026-12-10"),
    },
    ...writings.map((w) => ({
      url: absoluteUrl(writingPath(w.slug)),
      lastModified: new Date(w.dateModified ?? w.datePublished),
    })),
    ...repos.map((r) => {
      const storyDate = projectStories[r.slug]?.updatedAt;
      const latest = [r.updatedAt, storyDate].filter(Boolean).sort().at(-1)!;
      return {
        url: absoluteUrl(`/projects/${r.slug}`),
        lastModified: new Date(latest),
      };
    }),
  ];
}
