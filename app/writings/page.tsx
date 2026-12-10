import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import JsonLd from "../components/JsonLd";
import { collectionPage } from "@/lib/schema";
import { writings, writingPath } from "@/lib/writings";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

const WRITINGS_DESCRIPTION =
  "Thoughts on software engineering, artificial intelligence, robotics, startup culture, and building innovative products. Articles and insights from Devadath S.";

export const metadata: Metadata = pageMetadata({
  title: "Writings",
  description: WRITINGS_DESCRIPTION,
  path: "/writings",
});

export default function Writings() {
  return (
    <main className="min-h-screen flex items-center justify-center md:justify-end px-6 py-12">
      <JsonLd
        data={collectionPage({
          name: "Writings",
          description: WRITINGS_DESCRIPTION,
          path: "/writings",
          items: writings.map((w) => ({ name: w.title, path: writingPath(w.slug) })),
        })}
      />
      <div className="max-w-4xl w-full md:mr-[15%]">
        <SiteHeader active="writings" />

        {/* Content Section */}
        <div className="space-y-6 text-lg leading-relaxed max-w-3xl">
          <h1 className="text-3xl font-bold mb-8">Writings</h1>

          <Link
            href="/writings/my-gift-my-curse"
            className="group relative block border border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 md:p-8 transition-colors hover:border-gray-500 dark:hover:border-gray-400"
          >
            {/* corner screws */}
            <span
              className="absolute top-1.5 left-2.5 font-mono text-[10px] text-gray-400 dark:text-gray-600 select-none"
              aria-hidden="true"
            >
              +
            </span>
            <span
              className="absolute top-1.5 right-2.5 font-mono text-[10px] text-gray-400 dark:text-gray-600 select-none"
              aria-hidden="true"
            >
              +
            </span>
            <span
              className="absolute bottom-1.5 left-2.5 font-mono text-[10px] text-gray-400 dark:text-gray-600 select-none"
              aria-hidden="true"
            >
              +
            </span>
            <span
              className="absolute bottom-1.5 right-2.5 font-mono text-[10px] text-gray-400 dark:text-gray-600 select-none"
              aria-hidden="true"
            >
              +
            </span>

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-secondary mb-3">
              Teardown log · no. 001 ·{" "}
              <time dateTime="2026-07-10">10 Jul 2026</time>
            </p>
            <h2 className="text-2xl font-bold mb-2 group-hover:opacity-70 transition-opacity">
              This is my gift, My curse..
            </h2>
            <p className="text-base text-secondary mb-5">
              I have always had a habit of taking things apart. Toys, robots,
              jobs, my entire life. A mini story about breaking things to
              figure them out.
            </p>
            <p className="font-mono text-xs tracking-widest">
              OPEN THE TEARDOWN{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </p>
          </Link>

          <p className="font-mono text-xs text-gray-400 dark:text-gray-600 pt-4 select-none">
            {"// more writings loading... (whenever something else breaks)"}
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-sm text-secondary">© Devadath</footer>
      </div>
    </main>
  );
}
