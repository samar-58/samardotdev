import type { StaticImageData } from "next/image";

import aryventoryImg from "@/assets/aryventory.png";
import crowdmintImg from "@/assets/crowdmint.png";
import scoutImg from "@/assets/scout.png";
import vestingImg from "@/assets/vesting.png";
import avatarImg from "@/assets/samar_pfp.jpeg";

export const siteConfig = {
  name: "Samar",
  title: "Software Developer",
  description:
    "Software developer building across web, mobile, blockchain, and AI. TypeScript, Rust, Solidity.",
  url: "https://samardev.xyz",
  email: "sayedsamar58@gmail.com",
  github: "https://github.com/samar-58",
  linkedin: "https://www.linkedin.com/in/samar-sayyad-2641722bb/",
  twitter: "https://x.com/samardotdev",
  twitterHandle: "@samardotdev",
  githubUsername: "samar-58",
  available: true,
  availableLabel: "available for new work",
  avatar: avatarImg,
} as const;

export const bio: string[] = [
  "i'm samar, and i like building software across the entire stack — web, mobile, blockchain, and AI.",
  "i work with TypeScript, Python, Rust, and Solidity, and i care about the small details that make a product feel right.",
  "if you're building something meaningful, i'd love to help.",
];

export type SocialLink = {
  label: string;
  href: string;
  icon: "mail" | "github" | "linkedin" | "twitter";
};

export const socials: SocialLink[] = [
  { label: "email", href: `mailto:${siteConfig.email}`, icon: "mail" },
  { label: "github", href: siteConfig.github, icon: "github" },
  { label: "twitter", href: siteConfig.twitter, icon: "twitter" },
  { label: "linkedin", href: siteConfig.linkedin, icon: "linkedin" },
];

export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "languages",
    items: ["TypeScript", "Rust", "Solidity", "JavaScript", "Python"],
  },
  {
    category: "frontend",
    items: [
      "React Native",
      "Expo",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "TanStack",
      "Redux",
      "Zustand",
    ],
  },
  {
    category: "backend",
    items: [
      "Node.js",
      "Bun.js",
      "Express.js",
      "Hono.js",
      "Axum",
      "WebSockets",
      "Redis",
    ],
  },
  {
    category: "databases & ORMs",
    items: ["PostgreSQL", "Prisma", "Drizzle", "MongoDB", "Mongoose", "Neon"],
  },
  {
    category: "web3 / blockchain",
    items: [
      "Solidity",
      "Anchor",
      "Web3.js",
      "Ethers.js",
      "Wagmi",
      "Privy",
      "Foundry",
      "EIP-712",
      "UUPS",
      "EIP-1167",
      "Beacon Proxy",
    ],
  },
  {
    category: "genAI / AI",
    items: [
      "LLMs",
      "RAG",
      "Embeddings",
      "Vector DBs",
      "Weaviate",
      "Qdrant",
      "Agents",
      "Tool Calling",
      "MCP",
    ],
  },
  {
    category: "infrastructure",
    items: [
      "AWS",
      "Docker",
      "Git",
      "GitHub",
      "GitLab",
      "API Gateway",
      "Lambda",
      "ECR",
      "ECS",
    ],
  },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "software developer",
    company: "arysoft global services",
    period: "2025",
    bullets: [
      "built and maintained full-stack product features using TypeScript across frontend, backend APIs, database workflows, admin dashboards, and production states",
      "GoSchoolify: contributed to school ERP workflows — attendance, scheduling, communication, role-based access, and parent / staff journeys",
      "Aryventory: contributed to GST billing and inventory management for mobile-store businesses — tracking, billing flows, and dashboards",
    ],
  },
  {
    role: "freelance app developer",
    company: "upwork",
    period: "project-based",
    bullets: [
      "delivered client-facing mobile and full-stack features from requirements to deployable UI, APIs, and release-ready iterations",
      "MealMeal: AI meal-tracking with mobile meal capture, tracking flows, and AI-assisted insights",
      "HSL: service-commerce and appointment experience for hair-system customers with polished UI",
    ],
  },
];

export type ProjectCategory = "full-stack" | "web3" | "ai";

export type ProjectGroup = {
  id: ProjectCategory;
  label: string;
  blurb: string;
};

export const projectGroups: ProjectGroup[] = [
  {
    id: "ai",
    label: "ai",
    blurb: "agents, retrieval, and the guardrails around them",
  },
  {
    id: "web3",
    label: "web3",
    blurb: "onchain protocols and exchange infrastructure",
  },
  {
    id: "full-stack",
    label: "full stack",
    blurb: "end-to-end products — web, mobile, and the APIs behind them",
  },
];

export type Project = {
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  link: string | null;
  github: string | null;
  image: StaticImageData | null;
};

export const projects: Project[] = [
  {
    title: "Mnemos",
    category: "ai",
    description: "native Swift application exploring personal AI memory and knowledge workflows",
    tech: ["Swift", "AI"],
    link: null,
    github: "https://github.com/samar-58/mnemos",
    image: null,
  },
  {
    title: "Scout",
    category: "ai",
    description:
      "durable multi-agent research system — LangGraph specialists, Inngest-orchestrated pipelines, and typed propose→confirm persistence over live web evidence",
    tech: ["TypeScript", "Next.js", "FastAPI", "LangGraph", "Inngest", "PostgreSQL"],
    link: "https://scout.samardev.xyz",
    github: "https://github.com/samar-58/scout",
    image: scoutImg,
  },
  {
    title: "MCP Intent Firewall",
    category: "ai",
    description: "runtime policy enforcement and validation for MCP tool-using AI agents",
    tech: ["TypeScript", "MCP"],
    link: null,
    github: "https://github.com/samar-58/mcp-intent-firewall",
    image: null,
  },
  {
    title: "Vesting Factory",
    category: "web3",
    description: "smart-contract factory for creating and managing token vesting schedules",
    tech: ["Solidity", "Ethereum"],
    link: null,
    github: "https://github.com/samar-58/VestingFactory",
    image: null,
  },
  {
    title: "Player Vault",
    category: "web3",
    description: "Solidity vault contract for managing player-owned onchain assets",
    tech: ["Solidity", "Ethereum"],
    link: null,
    github: "https://github.com/samar-58/PlayerVault",
    image: null,
  },
  {
    title: "SolGuard",
    category: "web3",
    description: "onchain RBAC protocol — composable role-based access control for Solana programs",
    tech: ["TypeScript", "Solana", "Anchor"],
    link: "https://solguard.samardev.xyz",
    github: "https://github.com/samar-58/solguard",
    image: null,
  },
  {
    title: "CLOB Matching Engine",
    category: "web3",
    description: "central limit order book in Rust with price-time priority matching and stateful execution engine",
    tech: ["Rust", "Axum"],
    link: null,
    github: "https://github.com/samar-58/clob",
    image: null,
  },
  {
    title: "AMM",
    category: "web3",
    description: "Uniswap V2 style constant-product automated market maker for Solana using Anchor",
    tech: ["Rust", "Anchor", "Solana"],
    link: null,
    github: "https://github.com/samar-58/amm",
    image: null,
  },
  {
    title: "CLMM",
    category: "web3",
    description: "Uniswap V3 style concentrated liquidity market maker for Solana using Anchor",
    tech: ["Rust", "Anchor", "Solana"],
    link: null,
    github: "https://github.com/samar-58/clmm",
    image: null,
  },
  {
    title: "Sol Swap",
    category: "web3",
    description: "escrow-based token swapping contract on Solana",
    tech: ["TypeScript", "Anchor", "Solana"],
    link: null,
    github: "https://github.com/samar-58/sol-swap",
    image: null,
  },
  {
    title: "Anchor Escrow",
    category: "web3",
    description: "escrow smart contract on Solana written with the Anchor framework",
    tech: ["Rust", "Anchor", "Solana"],
    link: null,
    github: "https://github.com/samar-58/anchor-escrow",
    image: null,
  },
  {
    title: "Stake ETH",
    category: "web3",
    description: "Ethereum staking smart contract",
    tech: ["Solidity", "Ethereum"],
    link: null,
    github: "https://github.com/samar-58/stake-eth",
    image: null,
  },
  {
    title: "Aryventory",
    category: "full-stack",
    description:
      "GST billing and inventory management platform for mobile-store businesses — product, customer, billing, and operations workflows",
    tech: ["TypeScript", "React Native", "Node.js", "PostgreSQL"],
    link: "https://aryventory.com",
    github: null,
    image: aryventoryImg,
  },
  {
    title: "GoSchoolify",
    category: "full-stack",
    description:
      "school ERP product covering attendance, scheduling, communication, role-based access, and parent and staff workflows",
    tech: ["TypeScript", "React Native", "Node.js", "PostgreSQL"],
    link: "https://goschoolify.com",
    github: null,
    image: null,
  },
  {
    title: "HSL — Hair System Laboratoire",
    category: "full-stack",
    description:
      "service-commerce and appointment experience for hair-system customers, with polished discovery and booking journeys",
    tech: ["TypeScript", "React", "Next.js", "Node.js"],
    link: "https://hsl.ma",
    github: null,
    image: null,
  },
  {
    title: "MealMeal",
    category: "full-stack",
    description:
      "AI-assisted meal-tracking product with mobile-first meal capture, nutrition context, and user insights",
    tech: ["TypeScript", "React Native", "Expo", "AI"],
    link: "https://mealmeal.food",
    github: null,
    image: null,
  },
  {
    title: "Crowdmint",
    category: "full-stack",
    description: "data labelling platform with Solana-based reward distribution for workers",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Solana", "AWS"],
    link: "https://crowdmint.samardev.xyz",
    github: "https://github.com/samar-58/crowdmint",
    image: crowdmintImg,
  },
  {
    title: "Token Vesting",
    category: "full-stack",
    description: "Solana token-vesting dApp with cliff and linear release schedules",
    tech: ["TypeScript", "Solana", "Anchor"],
    link: null,
    github: "https://github.com/samar-58/token-vesting",
    image: vestingImg,
  },
  {
    title: "Tuto",
    category: "full-stack",
    description: "platform for tutors to run live classes and share high-quality recorded sessions",
    tech: ["TypeScript", "WebRTC"],
    link: null,
    github: "https://github.com/samar-58/tuto",
    image: null,
  },
];
