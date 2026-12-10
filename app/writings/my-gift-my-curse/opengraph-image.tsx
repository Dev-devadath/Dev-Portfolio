import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getWriting } from "@/lib/writings";

const post = getWriting("my-gift-my-curse");

export const alt = post.title;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({
    eyebrow: "Writing",
    title: post.title,
    subtitle: "A mini story about taking things apart",
  });
}
