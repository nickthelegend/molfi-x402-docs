import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/mdx/Callout";
import { Card } from "@/components/mdx/Card";
import { CardsGrid } from "@/components/mdx/CardsGrid";
import { Endpoint } from "@/components/mdx/Endpoint";
import { AddressBlock } from "@/components/mdx/AddressBlock";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Wrap prose content
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <article className="prose">{children}</article>
    ),
    // Custom components available in all MDX files
    Callout,
    Card,
    CardsGrid,
    Endpoint,
    AddressBlock,
    ...components,
  };
}
