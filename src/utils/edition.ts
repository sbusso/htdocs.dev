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
      "A dedicated kernel still leaves you in charge of what the guest can read.",
    section: "Infrastructure",
    summary:
      "An agent installs a dependency. You delete its container. Why is the lockfile on your Mac still changed?",
  },
  "after-the-browser": {
    art: "browser",
    caption:
      "An assistant needs the same evidence you’d look for in your order history.",
    section: "Interfaces",
    summary:
      "An agent orders a laptop. The reply never arrives. Is it safe to try again?",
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
