import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "../components/SiteHeader";
import JsonLd from "../components/JsonLd";
import { collectionPage } from "@/lib/schema";
import { fetchAllRepos } from "@/lib/github-api";
import { RepoData } from "@/lib/github-repos";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const revalidate = 3600; // Revalidate every hour

const PROJECTS_DESCRIPTION =
  "Explore Devadath S's latest open source projects, AI experiments, robotic builds, and software products. Featured projects include a chess-playing robot arm, Jarvis AI Humanoid Robot, AgentChat, and more.";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: PROJECTS_DESCRIPTION,
  path: "/projects",
});

export default async function Projects() {
  let repos: RepoData[] = [];

  try {
    repos = await fetchAllRepos();
  } catch (error) {
    console.error("Error fetching repos:", error);
  }

  // GitHub unreachable or rate-limited. During a background revalidation,
  // throwing keeps the last good page live instead of caching an empty one.
  // During the build there is no previous page, so render the fallback.
  if (repos.length === 0 && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("No projects returned from GitHub; keeping the cached page");
  }

  return (
    <main className="min-h-screen flex items-center justify-center md:justify-end px-6 py-12">
      <JsonLd
        data={collectionPage({
          name: "Projects",
          description: PROJECTS_DESCRIPTION,
          path: "/projects",
          items: repos.map((r) => ({ name: r.title, path: `/projects/${r.slug}` })),
        })}
      />
      <div className="max-w-4xl w-full md:mr-[15%]">
        <SiteHeader active="projects" />

        {/* Content Section */}
        <div className="space-y-8 max-w-3xl">
          <h1 className="text-3xl font-bold mb-8">Projects</h1>

          {repos.length === 0 ? (
            <p className="text-secondary">
              Projects are loading from GitHub. Meanwhile, they&apos;re all on{" "}
              <a
                href="https://github.com/Dev-devadath"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-70 transition-opacity"
              >
                github.com/Dev-devadath
              </a>
              .
            </p>
          ) : (
            <div className="space-y-6">
              {repos.map((repo) => (
                <ProjectCard key={repo.fullName} repo={repo} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-sm text-secondary">© Devadath</footer>
      </div>
    </main>
  );
}

function ProjectCard({ repo }: { repo: RepoData }) {
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
      <div className="flex gap-4">
        {/* Optional: Project Image */}
        {repo.image && (
          <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800">
            <Image
              src={repo.image}
              alt={`${repo.title} project preview`}
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="flex-1 min-w-0">
          {/* Title and Languages */}
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h2 className="text-xl font-bold hover:opacity-70 transition-opacity">
              <Link href={`/projects/${repo.slug}`} className="hover:underline">
                {repo.title}
              </Link>
            </h2>
            {repo.languages && repo.languages.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                {repo.languages.map((language, index) => (
                  <span
                    key={index}
                    className="text-xs px-2 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  >
                    {language}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Date */}
          <p className="text-sm text-secondary mb-3">
            Created{" "}
            <time dateTime={repo.createdAt}>
              {new Date(repo.createdAt).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              })}
            </time>
          </p>

          {/* Description/README Preview */}
          <p className="text-sm text-secondary mb-4 line-clamp-3">
            {repo.summary || repo.readme || repo.description}
          </p>

          {/* Links */}
          <div className="flex gap-3 text-sm flex-wrap">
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

          {/* Stars */}
          {repo.stars > 0 && (
            <div className="mt-3 flex items-center gap-1 text-xs text-secondary">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {repo.stars}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
