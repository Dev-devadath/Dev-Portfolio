// Human-readable names and one-line summaries for project repos.
// Keyed by the exact GitHub repo name. Anything missing falls back to the
// repo name and its GitHub description / README intro. Changing `title`
// never changes the page URL (that comes from the repo name).
//
// Drafted from each repo's README. Edit freely so they sound like you.

export interface ProjectOverride {
  title?: string;
  summary?: string;
}

export const projectOverrides: Record<string, ProjectOverride> = {
  "so101-chess": {
    title: "Chess Playing Robot",
    summary:
      "A robot arm that plays chess against you on a real board. An overhead webcam reads your move, then an SO-101 arm picks up a piece and plays back.",
  },
  AgentChat: {
    title: "AgentChat",
    summary:
      "Lets your Claude Code agent DM a teammate's Claude Code agent. Their machine answers from their repo, end-to-end encrypted. On PyPI as agentchat.py.",
  },
  "babu-cli": {
    title: "babu-cli",
    summary:
      "A CLI for controlling Bambu Lab 3D printers directly over MQTT, FTPS and the camera feed.",
  },
  "Persona-Skill": {
    title: "Persona Skill",
    summary:
      "A Claude skill that builds a digital persona from real chat history, so you can talk to it later or ask how someone would react.",
  },
  "Spiderman-Into-The-Valentine": {
    title: "Spider-Man: Into the Valentine",
    summary: "A little Spider-Man platformer game you can play in the browser.",
  },
  Hologram: {
    title: "Hologram",
    summary:
      "A digital human you can talk to. It listens, answers with an AI voice and lip-syncs as it speaks.",
  },
  Kaffe: {
    title: "Kaffe",
    summary:
      "Upload a piece of art or a product photo, and a team of AI agents turns it into a full branding and marketing kit.",
  },
  "Thumbnail-AI": {
    title: "Thumbnail AI",
    summary:
      "Makes YouTube thumbnails with a few AI agents: one summarises the video, one reads your images, one writes the prompt, one draws.",
  },
  TypePilot: {
    title: "TypePilot",
    summary:
      "A Chrome extension that puts AI in any text box. Type help: and your question, and the answer shows up right where you're typing.",
  },
  ChapterGenie: {
    title: "ChapterGenie",
    summary:
      "Paste a YouTube link and get clickable chapter timestamps, generated from the video's transcript with AI.",
  },
  WhaToEat: {
    title: "WhaToEat",
    summary:
      "Tells you the best dish to order at a restaurant, or the best place nearby for a dish you're craving, from real reviews.",
  },
  Jarvis_V5: {
    title: "Jarvis V5",
    summary:
      "Jarvis, my AI humanoid companion robot. 17 degrees of freedom, talks in English and Malayalam, tracks faces, gestures while talking and reads sign language.",
  },
  GeoLens: {
    title: "GeoLens",
    summary:
      "Uses NASA Earth observation data to give farmers location-specific insights like soil type, weather and crop suggestions.",
  },
};
