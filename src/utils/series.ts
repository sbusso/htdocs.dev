import { coverSlug } from "./edition";

export const series = [
  {
    id: "agents",
    title: "Building a coding agent",
    art: "harness",
    intro:
      "What belongs in the model, and what belongs in the software around it? Follow a request from the interface to the tools that carry it out.",
    articles: [
      [
        "after-the-browser",
        "Follow an order through a timeout. How can an agent tell whether it went through?",
      ],
      [
        "the-claw-code-story-whats-the-harness",
        "Look inside the code that connects the model to tools and context.",
      ],
      [
        "pi-ai-sdk-vs-anthropic-claude-agent-sdk",
        "Decide how much of that machinery you want to own.",
      ],
    ],
  },
  {
    id: "isolation",
    title: "A place for each agent",
    art: "machine",
    intro:
      "Two agents edit the same checkout. One changes a dependency while the other runs the tests. Where do you draw the boundary?",
    articles: [
      [
        "from-conductor-to-orchestrator-a-practical-guide-to-multi-agent-coding-in-2026",
        "Divide the work and decide who reviews each change.",
      ],
      [
        "os-level-sandboxing-for-ai-agents-nanoclaw--anthropics-sandbox-runtime",
        "Limit which files and network destinations an agent can reach.",
      ],
      [
        "a-machine-per-agent",
        "Run one test in two environments and check what survives teardown.",
      ],
    ],
  },
  {
    id: "tools",
    title: "Choosing tools that last",
    art: "browser",
    intro:
      "A popular repository, a useful tool and a system you can maintain are three different things. Here’s how I look at the evidence.",
    articles: [
      [
        coverSlug,
        "See why an apparent drop in GitHub stars turned out to be a measurement problem.",
      ],
      [
        "how-to-use-claude-code",
        "Try a real task and decide which steps deserve a reusable skill.",
      ],
      [
        "claudeclaw-a-composable-agent-orchestrator-for-claude-code",
        "Follow the choices I made when I adapted an existing project to my own needs.",
      ],
    ],
  },
] as const;
