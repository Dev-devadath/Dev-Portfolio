import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PERSON_NAME } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

let avatarDataUrl: Promise<string> | null = null;
function getAvatar(): Promise<string> {
  if (!avatarDataUrl) {
    avatarDataUrl = readFile(
      path.join(process.cwd(), "public", "avatar-square.jpg")
    ).then((buf) => `data:image/jpeg;base64,${buf.toString("base64")}`);
  }
  return avatarDataUrl;
}

function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const atWord = cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:]+$/, "");
  return `${atWord || cut}…`;
}

// Shared 1200x630 share card in the site's plain black-on-white style.
export async function ogImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  const avatar = await getAvatar();
  const titleSize = title.length > 40 ? 60 : title.length > 22 ? 72 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#ffffff",
          color: "#1a1a1a",
          padding: "72px 80px",
          gap: 64,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatar}
          width={280}
          height={280}
          alt=""
          style={{ borderRadius: 9999, objectFit: "cover", flexShrink: 0 }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            height: "100%",
            justifyContent: "center",
          }}
        >
          {eyebrow ? (
            <div
              style={{
                fontSize: 24,
                letterSpacing: 6,
                textTransform: "uppercase",
                color: "#666666",
                marginBottom: 20,
              }}
            >
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -1,
            }}
          >
            {clamp(title, 70)}
          </div>
          {subtitle ? (
            <div
              style={{
                fontSize: 32,
                lineHeight: 1.35,
                color: "#666666",
                marginTop: 24,
              }}
            >
              {clamp(subtitle, 120)}
            </div>
          ) : null}
          <div
            style={{
              display: "flex",
              fontSize: 26,
              marginTop: 40,
              color: "#1a1a1a",
            }}
          >
            {`devadath.dev · ${PERSON_NAME}`}
          </div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
