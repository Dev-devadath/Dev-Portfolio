import type { StoryVideo } from "./types";

// Portrait media is capped narrower so a phone video doesn't fill the screen.
function widthClass(width: number, height: number) {
  return height > width ? "max-w-sm" : "max-w-full";
}

export function Video({ video }: { video: StoryVideo }) {
  return (
    <figure className={`not-prose my-8 ${widthClass(video.width, video.height)}`}>
      <video
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        controls
        playsInline
        preload="none"
        className="w-full h-auto rounded-lg bg-black"
      >
        <a href={video.src}>Download the video</a>
      </video>
      <figcaption className="text-sm text-secondary mt-2">{video.description}</figcaption>
    </figure>
  );
}

export function Photo({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  return (
    <figure className={`not-prose my-8 ${widthClass(width, height)}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="w-full h-auto rounded-lg"
      />
      <figcaption className="text-sm text-secondary mt-2">{caption}</figcaption>
    </figure>
  );
}
