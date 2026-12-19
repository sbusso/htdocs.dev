// The journal selection is separate from article metadata and permalinks.
export const coverSlug =
  "a-list-is-a-snapshot-curating-awesome-ade-while-githubs-star-signal-went-dark";

type Print = {
  art: string;
  caption: string;
  section: string;
  summary: string;
};

export const prints: Partial<Record<string, Print>> = {
  [coverSlug]: {
    art: "signal",
    caption: "A gap in the event stream can look like a drop in interest.",
    section: "Open source",
    summary:
      "I checked about a hundred repositories for a list of coding tools. In my own data, I could see the exact day GH Archive started missing stars.",
  },
  "a-machine-per-agent": {
    art: "machine",
    caption:
      "Each agent gets its own kernel and a workspace it can throw away.",
    section: "Infrastructure",
    summary:
      "Why I’m looking at virtual machines again, this time to give each coding agent a machine of its own.",
  },
  "after-the-browser": {
    art: "browser",
    caption: "An agent can go straight to the API, skipping the browser.",
    section: "Interfaces",
    summary: "What do you build when the first user of your API is an agent?",
  },
  "the-claw-code-story-whats-the-harness": {
    art: "harness",
    caption:
      "The harness decides which tools a model can use and what it sees next.",
    section: "Architecture",
    summary:
      "A stray source map exposed the machinery around Claude Code. Here’s what it tells us about how agents work.",
  },
};
