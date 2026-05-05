import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground shadow-sm">
      {children}
    </span>
  );
}
