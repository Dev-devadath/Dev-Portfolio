// schema.org builders. Everything links back to one Person node
// (`#person`) and one WebSite node (`#website`) declared in the root layout,
// so search and AI engines see a single, consistent entity.

import {
  SITE_URL,
  PERSON_NAME,
  FIRST_NAME,
  SITE_DESCRIPTION,
  SAME_AS,
  PERSON_ID,
  WEBSITE_ID,
  AVATAR_URL,
  EMAIL,
  absoluteUrl,
} from "./site";

type Json = Record<string, unknown>;

const personRef = { "@id": PERSON_ID };
const websiteRef = { "@id": WEBSITE_ID };

export function siteGraph(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: PERSON_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: personRef,
        author: personRef,
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PERSON_NAME,
        givenName: FIRST_NAME,
        alternateName: [FIRST_NAME, "Dev-devadath"],
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: AVATAR_URL,
        },
        description: SITE_DESCRIPTION,
        email: `mailto:${EMAIL}`,
        nationality: { "@type": "Country", name: "India" },
        worksFor: { "@type": "Organization", name: "Devbotics" },
        knowsAbout: [
          "Artificial Intelligence",
          "Machine Learning",
          "Robotics",
          "AI Agents",
          "Natural Language Processing",
          "Computer Vision",
          "Software Development",
          "Web and App Development",
          "Robotic Perception",
          "Autonomous Systems",
          "Object Detection",
          "Speech and Voice Interfaces",
          "Embedded Systems",
          "Python",
          "JavaScript",
          "React",
          "Django",
          "TensorFlow",
          "OpenCV",
          "ROS2",
          "ESP32",
          "LeRobot",
        ],
        award: [
          "Young Innovator Award",
          "NASA Space Apps Challenge Winner",
          "Multiple Hackathon Winner",
          "Indian Science Fair Champion",
        ],
        sameAs: SAME_AS,
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbs(items: Crumb[]): Json {
  const all = [{ name: "Home", path: "/" }, ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function profilePage(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: PERSON_NAME,
    isPartOf: websiteRef,
    mainEntity: personRef,
    about: personRef,
  };
}

export function collectionPage(opts: {
  name: string;
  description: string;
  path: string;
  items?: { name: string; path: string }[];
}): Json {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: opts.name,
        description: opts.description,
        isPartOf: websiteRef,
        about: personRef,
        author: personRef,
        ...(opts.items && opts.items.length > 0
          ? {
              mainEntity: {
                "@type": "ItemList",
                itemListElement: opts.items.map((it, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: it.name,
                  url: absoluteUrl(it.path),
                })),
              },
            }
          : {}),
      },
      breadcrumbs([{ name: opts.name, path: opts.path }]),
    ],
  };
}

export function blogPosting(opts: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}): Json {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: opts.title,
        description: opts.description,
        datePublished: opts.datePublished,
        dateModified: opts.dateModified ?? opts.datePublished,
        inLanguage: "en",
        image: opts.image ?? `${url}/opengraph-image`,
        author: personRef,
        publisher: personRef,
        isPartOf: websiteRef,
      },
      breadcrumbs([
        { name: "Writings", path: "/writings" },
        { name: opts.title, path: opts.path },
      ]),
    ],
  };
}

export function softwareSourceCode(opts: {
  name: string;
  description: string;
  path: string;
  codeRepository: string;
  programmingLanguage: string[];
  dateCreated: string;
  dateModified?: string;
  homepage?: string | null;
  keywords?: string[];
}): Json {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        "@id": `${url}#code`,
        url,
        mainEntityOfPage: url,
        name: opts.name,
        description: opts.description,
        codeRepository: opts.codeRepository,
        ...(opts.programmingLanguage.length
          ? { programmingLanguage: opts.programmingLanguage }
          : {}),
        dateCreated: opts.dateCreated,
        ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
        ...(opts.homepage ? { sameAs: [opts.homepage] } : {}),
        ...(opts.keywords && opts.keywords.length
          ? { keywords: opts.keywords.join(", ") }
          : {}),
        author: personRef,
        creator: personRef,
        isPartOf: websiteRef,
      },
      breadcrumbs([
        { name: "Projects", path: "/projects" },
        { name: opts.name, path: opts.path },
      ]),
    ],
  };
}

export function videoObjects(
  videos: {
    src: string;
    poster: string;
    title: string;
    description: string;
    uploadDate: string;
    duration: number;
    width: number;
    height: number;
  }[],
  pagePath: string
): Json {
  return {
    "@context": "https://schema.org",
    "@graph": videos.map((v) => ({
      "@type": "VideoObject",
      name: v.title,
      description: v.description,
      thumbnailUrl: absoluteUrl(v.poster),
      contentUrl: absoluteUrl(v.src),
      uploadDate: v.uploadDate,
      duration: `PT${Math.round(v.duration)}S`,
      width: v.width,
      height: v.height,
      embedUrl: absoluteUrl(pagePath),
      author: personRef,
      creator: personRef,
      isPartOf: { "@id": `${absoluteUrl(pagePath)}#code` },
    })),
  };
}
