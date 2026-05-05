import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { safeApiFetch } from "@/lib/api";
import type { BrewLog } from "@/types/api";

export default async function BrewLogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const response = await safeApiFetch<{ brew_log?: BrewLog }>(`/api/v1/brew_logs/${id}`, {});
  if (!response.brew_log) notFound();
  const brewLog = response.brew_log;

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <article className="rounded-lg bg-paper p-6 shadow-soft md:p-8">
        <h1 className="text-4xl font-bold tracking-normal">{brewLog.coffee_name}</h1>
        <p className="mt-2 text-ink/65">por {brewLog.user_name}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge>{brewLog.method}</Badge>
          <Badge>{brewLog.coffee_grams}g de café</Badge>
          <Badge>{brewLog.water_ml}ml de água</Badge>
          <Badge>Nota {brewLog.rating}/5</Badge>
        </div>
        <dl className="mt-8 grid gap-4 md:grid-cols-3">
          <div><dt className="text-sm font-semibold">Moagem</dt><dd className="mt-1 text-sm text-ink/70">{brewLog.grind_size || "-"}</dd></div>
          <div><dt className="text-sm font-semibold">Temperatura</dt><dd className="mt-1 text-sm text-ink/70">{brewLog.water_temperature ? `${brewLog.water_temperature}°C` : "-"}</dd></div>
          <div><dt className="text-sm font-semibold">Tempo</dt><dd className="mt-1 text-sm text-ink/70">{brewLog.brew_time_seconds ? `${brewLog.brew_time_seconds}s` : "-"}</dd></div>
        </dl>
        <p className="mt-8 text-base leading-8 text-ink/75">{brewLog.notes}</p>
      </article>
    </section>
  );
}
