import { Coffee } from "lucide-react";
import { Button } from "./Button";

export function EmptyState({ title, description, href, action }: { title: string; description: string; href?: string; action?: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-card p-8 text-center shadow-soft">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent">
        <Coffee className="h-6 w-6 text-secondary" aria-hidden />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-foreground">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
      {href && action ? (
        <div className="mt-5">
          <Button href={href} variant="secondary">
            {action}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
