import Link from "next/link";
import { Star } from "lucide-react";
import type { BrewLog } from "@/types/api";
import { Badge } from "./Badge";

export function BrewLogCard({ brewLog }: { brewLog: BrewLog }) {
  return (
    <article className="rounded-lg border border-border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-lift">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link href={`/preparos/${brewLog.id}`} className="text-lg font-bold text-foreground hover:text-cocoa">
            {brewLog.coffee_name || "Café sem nome"}
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">por {brewLog.user_name}</p>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-sm font-semibold text-cocoa">
          <Star className="h-4 w-4 fill-clay" aria-hidden />
          {brewLog.rating}/5
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge>{brewLog.method}</Badge>
        <Badge>
          {brewLog.coffee_grams}g / {brewLog.water_ml}ml
        </Badge>
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">{brewLog.notes}</p>
      <p className="mt-4 border-t border-border pt-4 text-xs text-muted-foreground">{new Date(brewLog.created_at).toLocaleDateString("pt-BR")}</p>
    </article>
  );
}
