import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getRepoBySlug } from "@/lib/github-api";

export const alt = "Project by Devadath S";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const revalidate = 3600;

export default async function Image({ params }: { params: { slug: string } }) {
  const repo = await getRepoBySlug(params.slug);
  return ogImage({
    eyebrow: "Project",
    title: repo?.title ?? params.slug,
    subtitle: repo?.summary,
  });
}
