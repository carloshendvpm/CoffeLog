import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  children: ReactNode;
};

const variants = {
  primary: "bg-primary text-primary-foreground shadow-sm hover:bg-cocoa",
  secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-ink",
  outline: "border border-border bg-card text-foreground shadow-sm hover:bg-accent",
  ghost: "bg-transparent text-foreground hover:bg-accent"
};

export function Button({ href, variant = "primary", className = "", children, ...props }: ButtonProps) {
  const styles = cn(
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link className={styles} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
