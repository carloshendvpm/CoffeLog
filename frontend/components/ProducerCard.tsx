import Link from "next/link";
import type { ProducerProfile } from "@/types/api";
import { Badge } from "./Badge";

export function ProducerCard({ producer }: { producer: ProducerProfile }) {
  return (
    <article className="rounded-lg border border-border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-lift">
      <Link href={`/produtores/${producer.id}`} className="text-xl font-bold text-foreground hover:text-cocoa">
        {producer.brand_name}
      </Link>
      {producer.region ? (
        <div className="mt-3">
          <Badge>{producer.region}</Badge>
        </div>
      ) : null}
      <p className="mt-4 line-clamp-4 text-sm leading-6 text-muted-foreground">{producer.story}</p>
    </article>
  );
}
