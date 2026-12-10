import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";
import { PERSON_NAME } from "@/lib/site";

export type Section = "home" | "projects" | "writings" | "features" | "none";

const NAV: { key: Exclude<Section, "none">; href: string; label: string }[] = [
  { key: "home", href: "/", label: "HOME" },
  { key: "projects", href: "/projects", label: "PROJECTS" },
  { key: "writings", href: "/writings", label: "WRITINGS" },
  { key: "features", href: "/features", label: "FEATURES" },
];

// The name is the page's <h1> only on the homepage. Every other page has
// its own <h1> (its section title), so here the name renders as a <p> with
// the same classes: identical look, one H1 per page.
export function SiteHeader({ active }: { active: Section }) {
  const isHome = active === "home";

  return (
    <header className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-12">
      {/* Profile Image */}
      <div className="flex-shrink-0">
        <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
          <Image
            src="/avatar.jpg"
            alt={PERSON_NAME}
            width={80}
            height={80}
            className="w-full h-full object-cover avatar-position"
            priority
            quality={100}
          />
        </div>
      </div>

      {/* Header Section */}
      <div className="flex-1">
        {isHome ? (
          <h1 className="text-4xl font-bold mb-4">Devadath</h1>
        ) : (
          <Link href="/">
            <p className="text-4xl font-bold mb-4 hover:opacity-70 transition-opacity cursor-pointer">
              Devadath
            </p>
          </Link>
        )}

        {/* Navigation */}
        <nav className="flex gap-8 text-xs" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active === item.key ? "page" : undefined}
              className={
                active === item.key
                  ? "text-foreground hover:opacity-70 transition-opacity font-bold"
                  : "text-gray-500 dark:text-gray-400 hover:text-foreground transition-colors"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Spacer */}
      <div className="flex-[0.3]"></div>

      {/* Theme Toggle */}
      <ThemeToggle />
    </header>
  );
}
