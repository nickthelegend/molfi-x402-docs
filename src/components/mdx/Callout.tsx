import type { ReactNode } from "react";

type CalloutType = "info" | "warning" | "danger" | "success";

const ICONS: Record<CalloutType, string> = {
  info: "ℹ️",
  warning: "⚠️",
  danger: "🚨",
  success: "✅",
};

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}

export function Callout({ type = "info", title, children }: CalloutProps) {
  return (
    <div className={`callout callout-${type}`}>
      <span className="callout-icon">{ICONS[type]}</span>
      <div className="callout-body">
        {title && <strong>{title} — </strong>}
        {children}
      </div>
    </div>
  );
}
