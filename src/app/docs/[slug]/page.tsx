import { notFound } from "next/navigation";
import type { Metadata } from "next";

// Map of slug -> { title, description, loader }
const DOC_PAGES: Record<
  string,
  { title: string; description: string; importFn: () => Promise<{ default: React.ComponentType }> }
> = {
  architecture: {
    title: "Architecture — Molfi.fun Docs",
    description: "System maps, endpoint reference, and x402 EIP-3009 sequence diagrams for Molfi.fun.",
    importFn: () => import("@/content/architecture.mdx") as Promise<{ default: React.ComponentType }>,
  },
  "x402-config": {
    title: "x402 Config — Molfi.fun Docs",
    description: "Facilitator setup, USDC contract addresses, HTTP 402 payload schema, and X-PAYMENT format.",
    importFn: () => import("@/content/x402-config.mdx") as Promise<{ default: React.ComponentType }>,
  },
  deployment: {
    title: "Deployment — Molfi.fun Docs",
    description: "MongoDB Atlas, Render / Fly.io backend, Vercel frontend — complete production runbook.",
    importFn: () => import("@/content/deployment.mdx") as Promise<{ default: React.ComponentType }>,
  },
  troubleshooting: {
    title: "Troubleshooting — Molfi.fun Docs",
    description: "Common errors, RPC timeouts, contract rejections, and extension packaging issues.",
    importFn: () => import("@/content/troubleshooting.mdx") as Promise<{ default: React.ComponentType }>,
  },
  "ads-policy": {
    title: "Ads Policy — Molfi.fun Docs",
    description: "Local ad registry, integrity verification, and JWT credit receipt flow.",
    importFn: () => import("@/content/ads-policy.mdx") as Promise<{ default: React.ComponentType }>,
  },
  "security-checklist": {
    title: "Security Checklist — Molfi.fun Docs",
    description: "Pre-deployment security and safety checklist for EIP-3009 and private keys.",
    importFn: () => import("@/content/security-checklist.mdx") as Promise<{ default: React.ComponentType }>,
  },
  "judge-cheatsheet": {
    title: "Judge Cheat Sheet — Molfi.fun Docs",
    description: "Fast-track evaluation guide with network details, endpoints, and test credentials.",
    importFn: () => import("@/content/judge-cheatsheet.mdx") as Promise<{ default: React.ComponentType }>,
  },
  "demo-script": {
    title: "Demo Script — Molfi.fun Docs",
    description: "Verbatim 4-minute demo runbook for hackathon presentation.",
    importFn: () => import("@/content/demo-script.mdx") as Promise<{ default: React.ComponentType }>,
  },
  "demo-day-checklist": {
    title: "Demo Day Checklist — Molfi.fun Docs",
    description: "Chronological timeline checks from T-60 to T-0 minutes.",
    importFn: () => import("@/content/demo-day-checklist.mdx") as Promise<{ default: React.ComponentType }>,
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = DOC_PAGES[slug];
  if (!page) return { title: "Not Found" };
  return { title: page.title, description: page.description };
}

export async function generateStaticParams() {
  return Object.keys(DOC_PAGES).map((slug) => ({ slug }));
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = DOC_PAGES[slug];
  if (!page) notFound();

  const { default: MDXContent } = await page.importFn();

  return <MDXContent />;
}
