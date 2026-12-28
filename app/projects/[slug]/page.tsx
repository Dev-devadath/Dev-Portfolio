import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "../../components/SiteHeader";
import { Markdown } from "../../components/Markdown";
import JsonLd from "../../components/JsonLd";
import { fetchAllRepos, fetchRepoReadme, getRepoBySlug } from "@/lib/github-api";
import { pageMetadata } from "@/lib/metadata";
import { softwareSourceCode, videoObjects } from "@/lib/schema";
import { projectStories } from "./stories";

export const revalidate = 3600;

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  const repos = await fetchAllRepos();
  return repos.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const repo = await getRepoBySlug(params.slug);
  // Calling notFound() here (not just in the page) makes the 404 render
  // server-side before streaming starts.
  if (!repo) notFound();
  return pageMetadata({
    title: repo.title,
    description: repo.summary,
    path: `/projects/${repo.slug}`,
    type: "article",
    publishedTime: repo.createdAt,
    modifiedTime: repo.updatedAt,
    hasOwnImage: true,
  });
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export default async function ProjectPage({ params }: Params) {
  const repo = await getRepoBySlug(params.slug);
  if (!repo) notFound();

  const readme = await fetchRepoReadme(repo.fullName);
  const path = `/projects/${repo.slug}`;
  const story = projectStories[repo.slug];

  return (
    <main className="min-h-screen flex items-center justify-center md:justify-end px-6 py-12">
      <JsonLd
        data={softwareSourceCode({
          name: repo.title,
          description: repo.summary,
          path,
          codeRepository: repo.url,
          programmingLanguage: repo.languages,
          dateCreated: repo.createdAt,
          dateModified: repo.updatedAt,
          homepage: repo.homepage,
          keywords: repo.topics.filter((t) => !t.startsWith("portfolio-featured")),
        })}
      />
      {story && story.videos.length > 0 ? (
        <JsonLd data={videoObjects(story.videos, path)} />
      ) : null}
      <div className="max-w-4xl w-full md:mr-[15%]">
        <SiteHeader active="projects" />

        <article className="max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-xs tracking-widest text-secondary mb-6"
          >
            <Link href="/projects" className="hover:text-foreground transition-colors">
              ← PROJECTS
            </Link>
          </nav>

          <h1 className="text-3xl font-bold mb-3">{repo.title}</h1>

          {repo.summary && (
            <p className="text-lg leading-relaxed mb-4">{repo.summary}</p>
          )}

          <div className="flex items-center gap-3 flex-wrap mb-4">
            {repo.languages.map((language) => (
              <span
                key={language}
                className="text-xs px-2 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
              >
                {language}
              </span>
            ))}
          </div>

          <p className="text-sm text-secondary mb-4">
            Created <time dateTime={repo.createdAt}>{formatDate(repo.createdAt)}</time>
            {" · "}Updated <time dateTime={repo.updatedAt}>{formatDate(repo.updatedAt)}</time>
            {repo.stars > 0 && <> · ★ {repo.stars}</>}
          </p>

          <div className="flex gap-4 text-sm flex-wrap mb-10">
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:opacity-70 transition-opacity font-medium"
            >
              View on GitHub →
            </a>
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:text-foreground transition-colors"
              >
                Live Demo →
              </a>
            )}
          </div>

          {story ? (
            <section
              aria-label="Build story"
              className="border-t border-gray-200 dark:border-gray-800 pt-10"
            >
              <story.Story />
            </section>
          ) : null}

          {readme && story ? (
            <details className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-8 group">
              <summary className="cursor-pointer font-mono text-xs tracking-widest text-secondary hover:text-foreground transition-colors">
                TECHNICAL README FROM GITHUB
              </summary>
              <div className="pt-8">
                <Markdown
                  markdown={readme}
                  repoFullName={repo.fullName}
                  branch={repo.defaultBranch}
                />
              </div>
            </details>
          ) : readme ? (
            <section
              aria-label="README"
              className="border-t border-gray-200 dark:border-gray-800 pt-10"
            >
              <Markdown
                markdown={readme}
                repoFullName={repo.fullName}
                branch={repo.defaultBranch}
              />
            </section>
          ) : null}
        </article>

        <footer className="mt-16 text-sm text-secondary">© Devadath</footer>
      </div>
    </main>
  );
}
