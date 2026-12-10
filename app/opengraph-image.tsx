import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { PERSON_NAME, TAGLINE } from "@/lib/site";

export const alt = `${PERSON_NAME}: ${TAGLINE}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ title: PERSON_NAME, subtitle: TAGLINE });
}
