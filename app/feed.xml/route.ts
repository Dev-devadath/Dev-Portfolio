import { writings, writingPath } from "@/lib/writings";
import { SITE_URL, PERSON_NAME, SITE_DESCRIPTION, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const sorted = [...writings].sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished)
  );
  const items = sorted
    .map((w) => {
      const url = absoluteUrl(writingPath(w.slug));
      return `    <item>
      <title>${esc(w.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(w.description)}</description>
      <pubDate>${new Date(w.datePublished).toUTCString()}</pubDate>
      <dc:creator>${esc(PERSON_NAME)}</dc:creator>
    </item>`;
    })
    .join("\n");

  const lastBuild = sorted[0]
    ? new Date(sorted[0].dateModified ?? sorted[0].datePublished).toUTCString()
    : new Date(0).toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(`Writings by ${PERSON_NAME}`)}</title>
    <link>${SITE_URL}/writings</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${esc(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
