import type { Metadata } from "next";
import { PERSON_NAME, X_HANDLE } from "./site";

type PageMetaInput = {
  /** Short title; the root layout template appends " | Devadath S". */
  title: string;
  description: string;
  /** Path of the page, e.g. "/projects". Used for the canonical and og:url. */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

// Next.js replaces (rather than merges) the parent's openGraph/twitter
// objects when a page sets them, so every page builds the full set here.
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${PERSON_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: PERSON_NAME,
      locale: "en_US",
      ...(type === "article"
        ? {
            type: "article",
            publishedTime,
            modifiedTime,
            authors: [PERSON_NAME],
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      site: X_HANDLE,
      creator: X_HANDLE,
    },
  };
}
