import type { CollectionEntry } from "astro:content";
import slugify from "./slugify";
import { coverSlug, prints } from "./edition";

export const cover = {
  title: "When GitHub’s star signal",
  emphasis: "went dark",
};
const labels: Record<string, string> = {
  paos: "Personal agentic OS",
  ai: "Artificial intelligence",
  agents: "Agents",
  agent: "Agent design",
  "ai-agents": "AI agents",
  claude: "Claude",
  claudecode: "Claude Code",
  "claude-code": "Claude Code tooling",
  claudeclaw: "ClaudeClaw",
  harness: "Agent harnesses",
  mds: "Modern data stack",
  mcp: "Model Context Protocol",
  scraping: "Web scraping",
  python: "Python",
  docker: "Docker",
  n8n: "n8n",
  langchain: "LangChain",
  baas: "Backend as a service",
  k8s: "Kubernetes (K8s)",
  k3s: "K3s",
  gis: "Geographic information systems",
  cli: "Command line",
  otlp: "OpenTelemetry Protocol",
  opentelemetry: "OpenTelemetry",
  os: "Operating systems",
  macos: "macOS",
  ui: "User interfaces",
  api: "APIs",
  deployment: "Deployment",
  dx: "Developer experience",
  openai: "OpenAI",
  chatgpt: "ChatGPT",
  openclaw: "OpenClaw",
  dbt: "dbt",
  qemu: "QEMU",
  kvm: "KVM",
  golang: "Go",
  typescript: "TypeScript",
  smtp: "SMTP",
  openstreetmap: "OpenStreetMap",
  osm: "OSM data",
  d3: "D3",
  duckdb: "DuckDB",
};
export function topicLabel(tag: string) {
  const name = tag.replaceAll("-", " ");
  return Object.prototype.hasOwnProperty.call(labels, tag)
    ? labels[tag]
    : name.charAt(0).toUpperCase() + name.slice(1);
}

export const notes: Record<string, string> = {
  "what-is-claude-cowork-and-how-it-can-help-you-get-more-done":
    "One file is a duplicate. Two legitimate invoices have the same amount. Would a colleague catch both on the next run?",
  "personal-agentic-os-who-will-own-the-personal-knowledge-layer":
    "If you switch AI providers tomorrow, what happens to everything your assistant knows about you?",
  "from-conductor-to-orchestrator-a-practical-guide-to-multi-agent-coding-in-2026":
    "How I split planning, implementation and review when several agents work on the same codebase.",
  "pi-ai-sdk-vs-anthropic-claude-agent-sdk":
    "A choice between building the agent loop yourself and adopting the one that powers Claude Code.",
  "claudeclaw-a-composable-agent-orchestrator-for-claude-code":
    "How a fork of NanoClaw became a Claude Code plugin with separate messaging channels and execution environments.",
};
const dates = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
export function articleEntry({ data }: CollectionEntry<"blog">) {
  const slug = slugify(data);
  const date = new Date(data.updated || data.created);
  const print = prints[slug];
  const summary = print?.summary ?? notes[slug] ?? data.description ?? "";
  return {
    slug,
    title: data.title,
    label: slug === coverSlug ? [cover.title, cover.emphasis].join(" ") : "",
    date: date.toISOString(),
    when: dates.format(date),
    art: print?.art,
    summary:
      summary.length > 230
        ? summary.slice(0, 225).replace(/\s+\S*$/, "") + "…"
        : summary,
  };
}
export type Entry = ReturnType<typeof articleEntry>;
