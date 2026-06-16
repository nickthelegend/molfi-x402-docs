"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  {
    section: "Getting Started",
    links: [
      { href: "/", label: "Overview", icon: "🏠" },
      { href: "/docs/architecture", label: "Architecture", icon: "🏗️" },
    ],
  },
  {
    section: "Payments & Protocol",
    links: [
      { href: "/docs/x402-config", label: "x402 Config", icon: "⚙️" },
      { href: "/docs/ads-policy", label: "Ads Policy", icon: "📢" },
    ],
  },
  {
    section: "Operations",
    links: [
      { href: "/docs/deployment", label: "Deployment", icon: "🚀" },
      { href: "/docs/security-checklist", label: "Security Checklist", icon: "🔒" },
      { href: "/docs/troubleshooting", label: "Troubleshooting", icon: "🔧" },
    ],
  },
  {
    section: "Hackathon",
    links: [
      { href: "/docs/judge-cheatsheet", label: "Judge Cheat Sheet", icon: "⚡" },
      { href: "/docs/demo-script", label: "Demo Script", icon: "🎬" },
      { href: "/docs/demo-day-checklist", label: "Demo Day Checklist", icon: "✅" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      {/* Search */}
      <div className="search-container">
        <span className="search-icon">🔍</span>
        <input
          type="search"
          className="search-input"
          placeholder="Search docs..."
          id="docs-search"
          aria-label="Search documentation"
        />
      </div>

      {/* Nav sections */}
      {NAV.map((section) => (
        <div className="sidebar-section" key={section.section}>
          <div className="sidebar-section-title">{section.section}</div>
          {section.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`sidebar-link${pathname === link.href ? " active" : ""}`}
            >
              <span className="sidebar-link-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      ))}

      {/* Operator address quick widget */}
      <div style={{ marginTop: "auto", paddingTop: "1rem", borderTop: "1px solid var(--border-subtle)" }}>
        <div className="sidebar-section-title" style={{ marginBottom: "0.5rem" }}>Operator Wallet</div>
        <div style={{
          background: "var(--brand-purple-subtle)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "8px",
          padding: "0.625rem 0.75rem",
        }}>
          <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginBottom: "0.25rem" }}>Address</div>
          <div style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.65rem",
            color: "var(--text-code)",
            wordBreak: "break-all",
            lineHeight: 1.5,
          }}>
            0x635ee3EE5D1b...
          </div>
          <div style={{ fontSize: "0.65rem", color: "var(--warning)", marginTop: "0.375rem" }}>
            ⚠ Needs 0.05+ AVAX
          </div>
        </div>
      </div>
    </aside>
  );
}
