import type { ProjectStory } from "./types";
import so101Chess from "./so101-chess";

// Hand-written project write-ups, keyed by project slug (lower-cased repo
// name). A project with a story shows it above its GitHub README, which gives
// the page content of its own instead of only a copy of the README.
export const projectStories: Record<string, ProjectStory> = {
  "so101-chess": so101Chess,
};
