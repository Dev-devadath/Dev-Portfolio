import type { ComponentType } from "react";

export interface StoryVideo {
  /** Path under /public, e.g. "/projects/so101-chess/game-vs-arm.mp4" */
  src: string;
  /** Poster frame, same folder, .jpg */
  poster: string;
  title: string;
  description: string;
  /** ISO date the video was first posted */
  uploadDate: string;
  /** Seconds */
  duration: number;
  width: number;
  height: number;
}

export interface ProjectStory {
  /** Hand-written write-up shown above the README */
  Story: ComponentType;
  /** ISO date the story was last edited; feeds the sitemap's lastmod */
  updatedAt: string;
  /** Videos used in the story, for VideoObject structured data */
  videos: StoryVideo[];
}
