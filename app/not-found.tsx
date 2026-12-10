import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "./components/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center md:justify-end px-6 py-12">
      <div className="max-w-4xl w-full md:mr-[15%]">
        <SiteHeader active="none" />

        <div className="space-y-4 text-lg leading-relaxed max-w-3xl">
          <h1 className="text-3xl font-bold mb-8">404</h1>
          <p>This page broke, or never existed. Try one of these:</p>
          <p className="flex gap-6 text-sm font-bold">
            <Link href="/" className="underline hover:opacity-70 transition-opacity">
              Home
            </Link>
            <Link href="/projects" className="underline hover:opacity-70 transition-opacity">
              Projects
            </Link>
            <Link href="/writings" className="underline hover:opacity-70 transition-opacity">
              Writings
            </Link>
            <Link href="/features" className="underline hover:opacity-70 transition-opacity">
              Features
            </Link>
          </p>
        </div>

        <footer className="mt-16 text-sm text-secondary">- Dev</footer>
      </div>
    </main>
  );
}
