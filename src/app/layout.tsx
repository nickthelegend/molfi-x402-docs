import type { Metadata } from "next";
import "./globals.css";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Molfi.fun Docs — x402 · AI · Avalanche Fuji",
  description:
    "Complete developer documentation for Molfi.fun — the pay-per-use AI chat built on HTTP 402, EIP-3009, and Avalanche Fuji. Architecture, deployment, x402 config, and troubleshooting.",
  keywords: ["Molfi", "x402", "EIP-3009", "Avalanche", "AI", "USDC", "HTTP 402", "blockchain"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="docs-layout">
          <TopNav />
          <Sidebar />
          <main className="docs-main">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
