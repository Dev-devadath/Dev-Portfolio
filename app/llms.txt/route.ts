import { fetchAllRepos } from "@/lib/github-api";
import { writings, writingPath } from "@/lib/writings";
import { featuredPosts } from "@/lib/linkedin-posts";
import { PERSON_NAME, SITE_DESCRIPTION, SAME_AS, EMAIL, absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

// llms.txt (https://llmstxt.org): a plain Markdown summary of the site for
// AI assistants and answer engines. Generated from the same data as the pages.
export async function GET() {
  const repos = await fetchAllRepos().catch(() => []);

  const lines: string[] = [
    `# ${PERSON_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `This is the personal site of ${PERSON_NAME} (also written as Devadath; GitHub: Dev-devadath). Contact: ${EMAIL}.`,
    "",
    "## Profiles",
    "",
    ...SAME_AS.map((u) => `- ${u}`),
    "",
    "## Pages",
    "",
    `- [Home](${absoluteUrl("/")}): who I am`,
    `- [Projects](${absoluteUrl("/projects")}): open source projects, AI experiments and robot builds`,
    `- [Writings](${absoluteUrl("/writings")}): essays and stories`,
    `- [Features](${absoluteUrl("/features")}): talks, awards, press and showcases`,
    "",
    "## Writings",
    "",
    ...writings.map(
      (w) => `- [${w.title}](${absoluteUrl(writingPath(w.slug))}) (${w.datePublished}): ${w.description}`
    ),
    "",
  ];

  if (repos.length > 0) {
    lines.push("## Projects", "");
    for (const r of repos) {
      const extras = [
        `source: ${r.url}`,
        r.homepage ? `demo: ${r.homepage}` : null,
        r.languages.length ? `built with: ${r.languages.join(", ")}` : null,
      ]
        .filter(Boolean)
        .join("; ");
      lines.push(`- [${r.title}](${absoluteUrl(`/projects/${r.slug}`)}): ${r.summary} (${extras})`);
    }
    lines.push("");
  }

  lines.push("## Features", "");
  for (const p of featuredPosts) {
    lines.push(`- [${p.title}](${p.url}) (${p.date}): ${p.content}`);
  }
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
