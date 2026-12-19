// The journal selection is separate from article metadata and permalinks.
export const coverSlug =
  "a-list-is-a-snapshot-curating-awesome-ade-while-githubs-star-signal-went-dark";

type Print = {
  art: string;
  section: string;
  summary: string;
};

export const prints: Partial<Record<string, Print>> = {
  [coverSlug]: {
    art: "signal",
    section: "Open source",
    summary:
      "I checked about a hundred repositories for a list of coding tools. In my own data, I could see the exact day GH Archive started missing stars.",
  },
  "a-machine-per-agent": {
    art: "machine",
    section: "Infrastructure",
    summary:
      "Why I’m looking at virtual machines again, this time to give each coding agent a machine of its own.",
  },
  "after-the-browser": {
    art: "browser",
    section: "Interfaces",
    summary: "What do you build when the first user of your API is an agent?",
  },
  "the-claw-code-story-whats-the-harness": {
    art: "harness",
    section: "Architecture",
    summary:
      "A stray source map exposed the machinery around Claude Code. Here’s what it tells us about how agents work.",
  },
};
