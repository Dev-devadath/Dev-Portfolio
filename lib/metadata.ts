import type { Metadata } from "next";
import { PERSON_NAME, TAGLINE, X_HANDLE } from "./site";

type PageMetaInput = {
  /** Short title; the root layout template appends " | Devadath S". */
  title: string;
  description: string;
  /** Path of the page, e.g. "/projects". Used for the canonical and og:url. */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /**
   * Set when the route has its own opengraph-image file. Otherwise the
   * site-wide card is used: Next.js drops the root file-based image as soon
   * as a page defines its own openGraph object, so it's added back here.
   */
  hasOwnImage?: boolean;
};

const DEFAULT_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${PERSON_NAME}: ${TAGLINE}`,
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
  hasOwnImage = false,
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
      ...(hasOwnImage ? {} : { images: [DEFAULT_IMAGE] }),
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
      ...(hasOwnImage ? {} : { images: [DEFAULT_IMAGE.url] }),
    },
  };
}
