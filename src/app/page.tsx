import Link from "next/link";
import { CardsGrid } from "@/components/mdx/CardsGrid";
import { Card } from "@/components/mdx/Card";
import { Callout } from "@/components/mdx/Callout";

export default function DocsIndex() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-label">⚡ Avalanche Fuji · HTTP 402 · EIP-3009</div>
        <h1 className="hero-title">Molfi.fun Docs</h1>
        <p className="hero-sub">
          Complete developer reference for the pay-per-use AI chat built on
          HTTP&nbsp;402, on-chain USDC micropayments, and Avalanche Fuji.
        </p>
        <div className="hero-buttons">
          <Link href="/docs/architecture" className="btn-primary">
            Architecture →
          </Link>
          <Link href="/docs/x402-config" className="btn-ghost">
            x402 Config
          </Link>
        </div>
      </section>

      {/* Quick start callout */}
      <Callout type="info" title="New here?">
        Start with the <Link href="/docs/architecture">Architecture</Link> doc to understand the full system,
        then check <Link href="/docs/x402-config">x402 Config</Link> for the payment protocol setup.
      </Callout>

      {/* Card grid */}
      <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: "1.25rem", marginBottom: "1rem", color: "var(--text-primary)" }}>
        Documentation
      </h2>
      <CardsGrid>
        <Card
          href="/docs/architecture"
          icon="🏗️"
          title="Architecture"
          description="System maps, endpoint reference, and x402 EIP-3009 sequence diagrams."
        />
        <Card
          href="/docs/x402-config"
          icon="⚙️"
          title="x402 Config"
          description="Facilitator choice, USDC contract, HTTP 402 payload schema, and X-PAYMENT format."
        />
        <Card
          href="/docs/deployment"
          icon="🚀"
          title="Deployment"
          description="MongoDB Atlas, Render / Fly.io backend, Vercel frontend — full production runbook."
        />
        <Card
          href="/docs/troubleshooting"
          icon="🔧"
          title="Troubleshooting"
          description="Common errors, RPC timeouts, contract rejections, and extension packaging issues."
        />
        <Card
          href="/docs/ads-policy"
          icon="📢"
          title="Ads Policy"
          description="Local ad registry, integrity verification, JWT credit receipt flow."
        />
        <Card
          href="/docs/security-checklist"
          icon="🔒"
          title="Security Checklist"
          description="Pre-deployment security and safety checklist for EIP-3009 and private keys."
        />
        <Card
          href="/docs/judge-cheatsheet"
          icon="⚡"
          title="Judge Cheat Sheet"
          description="Fast-track evaluation guide with network details, endpoints, and test credentials."
        />
        <Card
          href="/docs/demo-script"
          icon="🎬"
          title="Demo Script"
          description="Verbatim 4-minute demo runbook for hackathon presentation."
        />
        <Card
          href="/docs/demo-day-checklist"
          icon="✅"
          title="Demo Day Checklist"
          description="Chronological timeline checks from T-60 to T-0 minutes."
        />
      </CardsGrid>

      {/* Operator address quick-ref */}
      <Callout type="warning" title="Operator Wallet">
        Fund the operator address before deploying contracts on Fuji:{" "}
        <code>0x635ee3EE5D1bADA3c2EF9b3A4a6c741a8460AeBE</code> — needs at least{" "}
        <strong>0.05 AVAX</strong> for gas. Get testnet AVAX at{" "}
        <a href="https://faucet.avax.network" target="_blank" rel="noopener noreferrer">faucet.avax.network</a>.
      </Callout>
    </>
  );
}
