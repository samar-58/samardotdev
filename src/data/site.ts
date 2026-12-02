import type { ImageMetadata } from "astro";

import avatar from "../../assets/samar_pfp.jpeg";
import scoutImg from "../../assets/scout.png";
import crowdmintImg from "../../assets/crowdmint.png";
import aryventoryImg from "../../assets/aryventory.png";
import vestingImg from "../../assets/vesting.png";

export const site = {
  name: "Samar Sayed",
  short: "samar",
  role: "software engineer",
  url: "https://samardev.xyz",
  description:
    "Samar is a software engineer building across systems, AI and blockchain, mostly in Rust, TypeScript and Python.",
  email: "sayedsamar58@gmail.com",
  github: "https://github.com/samar-58",
  githubUser: "samar-58",
  x: "https://x.com/samardotdev",
  xHandle: "@samardotdev",
  linkedin: "https://www.linkedin.com/in/samar-sayyad-2641722bb/",
  available: true,
  avatar,
} as const;

export const bio = [
  "i'm samar, and i like building software across the whole stack: web, mobile, blockchain and AI.",
  "lately i've been spending most of my time lower down, on runtimes, sync engines and the databases underneath them. i work mostly in Rust, TypeScript and Python, and i care about the small details that make software feel right.",
  "if you're building something meaningful, i'd love to help.",
];

export type Link = { label: string; href: string };

export const links: Link[] = [
  { label: "github", href: site.github },
  { label: "x", href: site.x },
  { label: "linkedin", href: site.linkedin },
  { label: "email", href: `mailto:${site.email}` },
];

/** What i'm building right now. Private repositories, so no links. */
export type Now = { title: string; what: string; tech: string };

export const now: Now[] = [
  {
    title: "regional objects",
    what: "a runtime for durable Rust objects. each one keeps its own SQLite database, takes idempotent commands and can wake itself on a timer.",
    tech: "Rust · SQLite",
  },
  {
    title: "durable agent runtime",
    what: "runs coding agents without keeping a VM alive the whole time. heavy commands borrow a machine only while they run.",
    tech: "TypeScript · SQLite · wasm",
  },
  {
    title: "edgesync",
    what: "a live-updating backend that runs inside your own Cloudflare Worker, on Durable Objects or your existing Postgres.",
    tech: "TypeScript · Cloudflare · Postgres",
  },
  {
    title: "relaybench",
    what: "a desktop and phone app for working with Codex and Claude Code on your Mac, another machine or a cloud sandbox.",
    tech: "Electron · Expo · SQLite",
  },
];

/** Projects with a screenshot. */
export type Featured = {
  title: string;
  what: string;
  tech: string[];
  year: string;
  image: ImageMetadata;
  live?: string;
  github?: string;
};

export const featured: Featured[] = [
  {
    title: "Scout",
    what: "stress-tests a startup idea. seven specialist agents work over live web research, and anything that changes your thesis needs your confirmation first.",
    tech: ["Next.js", "FastAPI", "LangGraph", "Inngest", "PostgreSQL"],
    year: "2026",
    image: scoutImg,
    live: "https://scout.samardev.xyz",
    github: "https://github.com/samar-58/scout",
  },
  {
    title: "Crowdmint",
    what: "a data-labelling platform where workers earn SOL. payouts are queued per worker, signed through AWS KMS and reconciled against the chain.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Solana", "AWS"],
    year: "2026",
    image: crowdmintImg,
    live: "https://crowdmint.samardev.xyz",
    github: "https://github.com/samar-58/crowdmint",
  },
  {
    title: "Aryventory",
    what: "GST billing and inventory for mobile-store businesses: products, customers, billing and day-to-day operations. built at Arysoft.",
    tech: ["React Native", "Node.js", "PostgreSQL"],
    year: "2025",
    image: aryventoryImg,
    live: "https://aryventory.com",
  },
  {
    title: "Token Vesting",
    what: "a Solana dApp for creating and managing token vesting schedules, with cliff and linear release.",
    tech: ["Anchor", "Solana", "TypeScript"],
    year: "2026",
    image: vestingImg,
    github: "https://github.com/samar-58/token-vesting",
  },
];

/** Everything else, newest first within each group. */
export type Project = { title: string; what: string; tech: string; href: string };
export type Group = { name: string; items: Project[] };

export const groups: Group[] = [
  {
    name: "ai",
    items: [
      { title: "Mnemos", what: "a local-first memory layer for AI agents on macOS", tech: "Swift", href: "https://github.com/samar-58/mnemos" },
      { title: "MCP Intent Firewall", what: "runtime policy checks before an agent's MCP tool call runs", tech: "TypeScript", href: "https://github.com/samar-58/mcp-intent-firewall" },
    ],
  },
  {
    name: "web3",
    items: [
      { title: "SolGuard", what: "on-chain role-based access control for Solana programs", tech: "Anchor", href: "https://solguard.samardev.xyz" },
      { title: "CLOB", what: "a limit order book with price-time priority matching", tech: "Rust · Axum", href: "https://github.com/samar-58/clob" },
      { title: "CLMM", what: "a Uniswap V3 style concentrated liquidity market maker", tech: "Anchor", href: "https://github.com/samar-58/clmm" },
      { title: "AMM", what: "a Uniswap V2 style constant-product market maker", tech: "Anchor", href: "https://github.com/samar-58/amm" },
      { title: "Vesting Factory", what: "a contract factory for token vesting schedules", tech: "Solidity", href: "https://github.com/samar-58/VestingFactory" },
      { title: "Player Vault", what: "a vault contract for player-owned on-chain assets", tech: "Solidity", href: "https://github.com/samar-58/PlayerVault" },
      { title: "Sol Swap", what: "escrow-based token swaps on Solana", tech: "Anchor", href: "https://github.com/samar-58/sol-swap" },
      { title: "Stake ETH", what: "an Ethereum staking contract", tech: "Solidity", href: "https://github.com/samar-58/stake-eth" },
    ],
  },
  {
    name: "products",
    items: [
      { title: "GoSchoolify", what: "a school ERP: attendance, scheduling, communication and roles", tech: "React Native · Node.js", href: "https://goschoolify.com" },
      { title: "MealMeal", what: "AI-assisted meal tracking, built for a client", tech: "React Native · Expo", href: "https://mealmeal.food" },
      { title: "HSL", what: "discovery and booking for a hair-systems laboratory", tech: "Next.js", href: "https://hsl.ma" },
      { title: "Tuto", what: "live classes for tutors, with high-quality recordings", tech: "WebRTC", href: "https://github.com/samar-58/tuto" },
    ],
  },
];

export type Job = { role: string; company: string; when: string; points: string[] };

export const experience: Job[] = [
  {
    role: "software developer",
    company: "Arysoft Global Services",
    when: "2025",
    points: [
      "built and maintained product features in TypeScript, across frontend, APIs, database workflows and admin dashboards.",
      "GoSchoolify: school ERP workflows for attendance, scheduling, communication, role-based access and parent and staff journeys.",
      "Aryventory: GST billing and inventory for mobile-store businesses, including tracking, billing flows and dashboards.",
    ],
  },
  {
    role: "freelance app developer",
    company: "Upwork",
    when: "project-based",
    points: [
      "took client mobile and full-stack features from requirements to release.",
      "MealMeal: AI meal tracking with mobile meal capture and insights.",
      "HSL: a service-commerce and booking experience for hair-system customers.",
    ],
  },
];

export const stack: { name: string; items: string }[] = [
  { name: "languages", items: "Rust, TypeScript, Python, Solidity, Swift" },
  { name: "backend", items: "Node.js, Bun, Axum, Hono, Express, FastAPI, WebSockets" },
  { name: "data", items: "PostgreSQL, SQLite, Redis, Prisma, Drizzle, MongoDB" },
  { name: "frontend", items: "React, Next.js, React Native, Expo, Tailwind" },
  { name: "web3", items: "Anchor, Foundry, Ethers, Wagmi, upgradeable proxies" },
  { name: "ai", items: "agents, tool calling, MCP, LangGraph, RAG, vector databases" },
  { name: "infra", items: "Cloudflare Workers, AWS (Lambda, ECS, SQS, KMS), Docker" },
];
