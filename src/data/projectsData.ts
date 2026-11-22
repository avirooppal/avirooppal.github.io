import type { ComponentType } from "react";
import { Cpu, Network, Search, Shield, Radio, Layers } from "lucide-react";
import {
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiLangchain,
  SiFastapi,
  SiRedis,
  SiPython,
  SiPostgresql,
  SiDocker,
  SiPytorch,
  SiSqlite,
  SiGooglechrome,
  SiOllama,
} from "react-icons/si";

export type TechIcon = ComponentType<{ className?: string }>;
export type TechKey =
  | "next"
  | "ts"
  | "react"
  | "langchain"
  | "fastapi"
  | "redis"
  | "python"
  | "postgres"
  | "docker"
  | "pytorch"
  | "sqlite"
  | "chrome"
  | "ollama"
  | "rag"
  | "websockets"
  | "gpu"
  | "sandbox"
  | "memory";

export type TechItem = TechKey | { label: string; tooltip?: string };

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  status: "Live" | "Open Source" | "Built";
  description: string;
  bullets: string[];
  tech: TechItem[];
  allTech: string[];
  github: string;
  live: string;
  hasPin: boolean;
  previewImage?: string;
  previewAccent: string;
  previewTag: string;
  previewLines: string[];
}

export const iconMap: Record<TechKey, TechIcon> = {
  next: SiNextdotjs,
  ts: SiTypescript,
  react: SiReact,
  langchain: SiLangchain,
  fastapi: SiFastapi,
  redis: SiRedis,
  python: SiPython,
  postgres: SiPostgresql,
  docker: SiDocker,
  pytorch: SiPytorch,
  sqlite: SiSqlite,
  chrome: SiGooglechrome,
  ollama: SiOllama,
  rag: Search,
  websockets: Radio,
  gpu: Cpu,
  sandbox: Shield,
  memory: Layers,
};

export const techNames: Record<TechKey, string> = {
  next: "Next.js",
  ts: "TypeScript",
  react: "React",
  langchain: "LangChain",
  fastapi: "FastAPI",
  redis: "Redis",
  python: "Python",
  postgres: "PostgreSQL",
  docker: "Docker",
  pytorch: "PyTorch",
  sqlite: "SQLite",
  chrome: "Manifest V3",
  ollama: "Ollama",
  rag: "On-Device RAG",
  websockets: "WebSockets",
  gpu: "GPU Inference",
  sandbox: "Sandboxed Tools",
  memory: "Replay Buffers",
};

export const projectsData: Project[] = [
  {
    slug: "sanctum",
    title: "Sanctum",
    subtitle: "Local-First AI Workspace (Windows Desktop)",
    status: "Live",
    description:
      "Local-first LLM desktop workspace for Windows combining streaming Ollama inference, on-device document RAG, and a sandboxed agent tool layer.",
    bullets: [
      "Built a streaming pipeline from the UI through an authenticated loopback API to Ollama, with model discovery, download progress, cancellation and retry handling, covered by stream-parsing and state-transition tests.",
      "Implemented on-device document RAG (PDF, DOCX, Markdown, JSON, CSV via PDF.js and Mammoth) with passage retrieval over user-selected collections.",
      "Designed a sandboxed agent tool layer for tool-capable models (Qwen3): file list/read/create/edit/rename/delete with path confinement, exact-match edits, non-overwriting creates, recoverable deletes, and caps on model rounds and tool calls.",
    ],
    tech: ["ollama", "ts", "next", "react", "python", "rag", "sandbox"],
    allTech: [
      "Ollama",
      "TypeScript",
      "Next.js",
      "React",
      "Zustand",
      "C# / WebView2",
      "Python",
      "PDF.js",
      "Mammoth",
      "Qwen3",
    ],
    github: "https://github.com/avirooppal/Sanctum",
    live: "https://avirooppal.github.io/Sanctum/",
    hasPin: true,
    previewImage: "/projects/sanctum.png",
    previewAccent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    previewTag: "OLLAMA · RAG · SANDBOX",
    previewLines: [
      "> sanctum.stream(model='qwen3:8b', loopback=true)",
      "  ├─ docs.index(['pdf', 'docx', 'md', 'csv'])",
      "  ├─ tools.guard(path_confinement=strict)",
      "  └─ status: 100% local · zero telemetry",
    ],
  },
  {
    slug: "vanta",
    title: "Vanta",
    subtitle: "Self-Hosted Deep Research API",
    status: "Live",
    description:
      "Privacy-first Research-as-a-Service platform automating multi-round research workflows: query planning, web search, content extraction, fact synthesis, and cited report generation.",
    bullets: [
      "Scalable asynchronous queue-based modular monolith built on FastAPI, PostgreSQL, Redis, and ARQ.",
      "Database persistence, webhook integration, and structured source tracking across multi-round research jobs.",
      "Conversational report querying over completed findings with cited synthesis.",
    ],
    tech: ["fastapi", "python", "postgres", "redis", "docker"],
    allTech: [
      "FastAPI",
      "Python 3.11",
      "PostgreSQL",
      "Redis",
      "SQLAlchemy",
      "ARQ",
      "SearXNG",
      "Docker",
      "LLM APIs",
    ],
    github: "https://github.com/avirooppal/Vanta-Deep-Research-API",
    live: "https://vanta-hazel.vercel.app/",
    hasPin: true,
    previewImage: "/projects/vanta.png",
    previewAccent: "from-sky-500/20 via-indigo-500/10 to-transparent",
    previewTag: "DEEP RESEARCH · ARQ · SEARXNG",
    previewLines: [
      "POST /v1/research/jobs { depth: 'deep' }",
      "  ├─ plan_queries() -> 12 sub-queries",
      "  ├─ searxng.extract() -> 38 verified sources",
      "  └─ report.synthesize(citations=true)",
    ],
  },
  {
    slug: "neurosleepnet",
    title: "NeuroSleepNet v1.0",
    subtitle: "Memory Infrastructure",
    status: "Live",
    description:
      "Memory-augmented learning framework to mitigate catastrophic forgetting in AI agents through latent replay buffers and automatic task-boundary detection.",
    bullets: [
      "Latent replay buffers preventing knowledge erosion in small language models during continual adaptation.",
      "Designed an LLM sidecar memory injection mechanism for persistent context retention.",
      "Monitoring dashboards for real-time retention analysis across task boundaries.",
    ],
    tech: ["pytorch", "langchain", "python", "memory"],
    allTech: [
      "PyTorch",
      "LangChain",
      "Replay Buffers",
      "LLM Sidecars",
      "Continual Learning",
    ],
    github: "https://github.com/avirooppal/NeuroSleepNet",
    live: "https://neuro-sleep-net.vercel.app/",
    hasPin: false,
    previewImage: "/projects/neurosleepnet.png",
    previewAccent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    previewTag: "CONTINUAL LEARNING · PYTORCH",
    previewLines: [
      "replay_buffer.consolidate(latent_dim=768)",
      "  ├─ boundary_detector.trigger(drift=0.042)",
      "  ├─ sidecar.inject(top_k=16)",
      "  └─ retention_score: 96.4% across tasks",
    ],
  },
  {
    slug: "watchnt",
    title: "WatchNT",
    subtitle: "Privacy-First Meeting Assistant",
    status: "Open Source",
    description:
      "Open-source meeting assistant capturing tab audio and live captions across Google Meet, Zoom Web, and MS Teams Web to automate transcription and intelligence extraction.",
    bullets: [
      "Containerized FastAPI backend paired with a Manifest V3 Chrome extension.",
      "Local Faster-Whisper STT with parallel Pydantic JSON pipelines for structured extraction.",
      "Bring-Your-Own-Keys (BYOK) supporting offline Ollama and cloud LLMs.",
    ],
    tech: ["fastapi", "react", "ts", "chrome", "ollama", "sqlite", "docker"],
    allTech: [
      "FastAPI",
      "React 19",
      "TypeScript",
      "Manifest V3",
      "Faster-Whisper",
      "Ollama",
      "SQLite",
      "Docker",
    ],
    github: "https://github.com/avirooppal/Watchnt",
    live: "",
    hasPin: false,
    previewImage: "/projects/watchnt.png",
    previewAccent: "from-amber-500/20 via-orange-500/10 to-transparent",
    previewTag: "FASTER-WHISPER · MV3 · BYOK",
    previewLines: [
      "capture.stream(tab='meet|zoom|teams')",
      "  ├─ whisper.transcribe(local=true)",
      "  ├─ pydantic.extract(['actions', 'decisions'])",
      "  └─ store.sqlite(encrypted=local)",
    ],
  },
  {
    slug: "realtime-voice-ai",
    title: "Real-Time Voice AI",
    subtitle: "Low-Latency Voice-to-Voice Platform",
    status: "Built",
    description:
      "Low-latency conversational Voice-to-Voice AI platform integrating Speech-to-Text, LLM inference, and Text-to-Speech into a scalable streaming architecture.",
    bullets: [
      "Sub-second end-to-end bidirectional voice turnaround over streaming audio frames.",
      "WebSocket streaming API with Redis session orchestration and state persistence.",
      "Optimized GPU inference and containerized FastAPI backend hardened for production.",
    ],
    tech: ["python", "fastapi", "redis", "websockets", "docker", "gpu"],
    allTech: [
      "Python",
      "FastAPI",
      "Redis",
      "WebSockets",
      "Docker",
      "GPU Inference",
    ],
    github: "https://github.com/avirooppal",
    live: "",
    hasPin: false,
    previewAccent: "from-rose-500/20 via-pink-500/10 to-transparent",
    previewTag: "STT → LLM → TTS · <1s RTT",
    previewLines: [
      "ws://voice.stream/v1/session",
      "  ├─ stt.chunk() -> 120ms",
      "  ├─ llm.first_token() -> 240ms",
      "  └─ tts.audio_out() -> sub-second RTT",
    ],
  },
];
