import Link from "next/link";
import { Badge } from "./Badge";
import type { Coffee } from "@/types/api";
import { roastLabels } from "@/lib/constants";

export function CoffeeCard({ coffee }: { coffee: Coffee }) {
  return (
    <article className="group rounded-lg border border-border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link href={`/cafes/${coffee.id}`} className="text-xl font-bold text-foreground group-hover:text-cocoa">
            {coffee.name}
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">{coffee.producer?.brand_name}</p>
        </div>
        <Badge>{roastLabels[coffee.roast_level] || coffee.roast_level}</Badge>
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">{coffee.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {coffee.region ? <Badge>{coffee.region}</Badge> : null}
        {coffee.recommended_methods?.slice(0, 2).map((method) => <Badge key={method}>{method}</Badge>)}
      </div>
      {coffee.tasting_notes?.length ? <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">{coffee.tasting_notes.join(", ")}</p> : null}
    </article>
  );
}
