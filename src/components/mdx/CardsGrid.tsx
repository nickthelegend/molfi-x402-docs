import type { ReactNode } from "react";

interface CardsGridProps {
  children: ReactNode;
}

export function CardsGrid({ children }: CardsGridProps) {
  return <div className="cards-grid">{children}</div>;
}
