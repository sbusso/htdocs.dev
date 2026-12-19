// Short introductions for topics with several articles. Single-post tags stay out of search.
export const topicSummaries: Record<string, string> = {
  agents:
    "Where should a coding agent work, and who reviews the result? Compare isolated machines, Git worktrees and the tools that coordinate several agents.",
  harness:
    "What happens between a model choosing a tool and a change reaching production? Follow the code that routes requests, checks permissions and handles retries.",
  claudecode:
    "Set up Claude Code for a real project, decide which tools it can run and check what a sandbox actually protects.",
  "claude-code":
    "How do you keep a Claude Code session running across messages? MotherClaw and ClaudeClaw explore routing, persistence and isolation.",
  docker:
    "Run services behind Caddy, deploy Prefect with Docker Compose and see what a container shares with the machine running it.",
  automation:
    "Before handing a recurring task to Cowork or OpenClaw, decide what a person must check. Start with a folder of practice invoices.",
  macos:
    "Set up a Mac for development, manage its dependencies and decide when a coding agent needs a separate virtual machine.",
  productivity:
    "Would you trust an assistant’s payment list? Try a duplicate invoice in Claude Cowork, then explore which everyday tasks fit OpenClaw.",
  ai: "Test a desktop assistant with sample files, choose tools for coding agents and decide how much access to grant them.",
  claude:
    "Explore how Claude handles a folder of files, a coding session or a reusable skill, and where a human reviewer needs to step in.",
  sandbox:
    "Trace which files and processes an agent can reach, from operating system controls to isolated environments for messaging assistants.",
  orchestration:
    "What coordinates work when a task spans several tools? Look inside an agent harness and compare open-source workflow engines.",
  skills:
    "Turn a recurring data engineering task into an agent skill. Decide what to document, what to put in code and when the agent should stop.",
  "ai-agents":
    "Compare the work of running a personal assistant with the options for building an AI tool on an open-source low-code platform.",
  agent:
    "Who controls an action when software acts on your behalf? Explore the personal agent and the API that must handle a lost confirmation.",
  nanoclaw:
    "Follow two projects that adapt NanoClaw for Claude Code and see how their designs handle conversations and separate execution environments.",
  scraping:
    "Choose a crawler for a news archive, compare open-source scraping tools and learn when a simple HTTP request will do.",
  posts:
    "Short infrastructure notes on checking a page with curl, replacing Docker Desktop and understanding Kubernetes.",
  python:
    "Explore the Python data stack, compare news crawlers and configure a Python project for work with Claude Code.",
  langchain:
    "Connect LangChain to n8n and compare other open-source tools for building AI applications with little code.",
  auth: "When is HTTP Basic authentication enough? Explore a small Cloudflare example and alternatives that provide a full authentication backend.",
  golang:
    "Find Go libraries for collecting web pages and processing the text they contain, from scraping to natural language processing.",
  opentelemetry:
    "Bring Docker and Caddy logs together and compare reverse proxies that work with OpenTelemetry.",
  cloudflare:
    "Build a ChatGPT app on Cloudflare with the OpenAI Apps SDK or add an authentication check in front of a web page.",
  plugin:
    "Follow the design of two Claude Code plugins that connect messaging channels to agents and keep conversation state between requests.",
  backend:
    "Which parts of an application should a backend service handle? Compare open-source options for data storage and authentication.",
  bun: "Use bunx to run command-line tools and see where Bun fits in a full-stack development setup with Claude Code.",
  scrapy:
    "Decide when a scraper needs Scrapy and when to reach for Requests with Parsel or Beautiful Soup.",
  dagster:
    "Start with a Dagster pipeline, see how it fits into a data stack and compare other open-source orchestration tools.",
  claudeclaw:
    "Look inside ClaudeClaw’s message routing and compare the agent SDKs available for running persistent conversations.",
  n8n: "Build a custom n8n node in Docker, connect LangChain and compare n8n with other open-source automation tools.",
  mds: "Explore how the parts of a modern data stack fit together and where Dagster coordinates data processing.",
  smtp: "Configure an SMTP server with KumoMTA and investigate email delivery issues by checking IP and domain reputation.",
  workflow:
    "Explore two ways to organize recurring work, from a developer’s command line to a cloud pipeline for processing video.",
  anthropic:
    "Get started with Anthropic’s Claude Code and examine the operating system controls that limit what an agent can access.",
  prefect:
    "Deploy Prefect with Docker Compose and compare its approach to scheduling jobs with other open-source workflow engines.",
  kubernetes:
    "Learn the basic Kubernetes objects, compare deployment strategies for smaller teams and explore running batch jobs in the cloud.",
  data: "Choose Python tools for a data pipeline and see how Dagster coordinates the work between them.",
  react:
    "Set up a React project for Claude Code and explore a simple way to put an authentication check in front of a deployed app.",
  caddy:
    "Route requests to Docker services with Caddy, collect proxy logs and compare OpenTelemetry support across reverse proxies.",
  kumomta:
    "Set up KumoMTA, ship logs with Filebeat and investigate delivery problems by checking sender reputation.",
};
