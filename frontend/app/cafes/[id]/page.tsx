import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/Badge";
import { BrewLogCard } from "@/components/BrewLogCard";
import { Button } from "@/components/Button";
import { roastLabels, processLabels } from "@/lib/constants";
import { safeApiFetch } from "@/lib/api";
import type { Coffee } from "@/types/api";

export default async function CafeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const response = await safeApiFetch<{ coffee?: Coffee }>(`/api/v1/coffees/${id}`, {});
  if (!response.coffee) notFound();
  const coffee = response.coffee;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="rounded-lg bg-paper p-6 shadow-soft md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-normal text-ink">{coffee.name}</h1>
            <p className="mt-2 text-ink/65">{coffee.producer.brand_name} · {coffee.region}</p>
          </div>
          {coffee.purchase_url ? (
            <Button href={coffee.purchase_url} variant="secondary">
              Comprar <ExternalLink className="h-4 w-4" aria-hidden />
            </Button>
          ) : null}
        </div>
        <p className="mt-6 text-base leading-8 text-ink/75">{coffee.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge>Torra {roastLabels[coffee.roast_level]}</Badge>
          <Badge>Processo {processLabels[coffee.process]}</Badge>
          {coffee.variety ? <Badge>{coffee.variety}</Badge> : null}
          {coffee.recommended_methods.map((method) => <Badge key={method}>{method}</Badge>)}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold">Notas sensoriais</h2>
            <p className="mt-2 text-sm leading-6 text-ink/70">{coffee.tasting_notes.join(", ")}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Produtor</h2>
            <p className="mt-2 text-sm leading-6 text-ink/70">{coffee.producer.story}</p>
            <Button href={`/produtores/${coffee.producer.id}`} variant="ghost" className="mt-3">Abrir perfil</Button>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-2xl font-bold">Preparos com este café</h2>
        {coffee.brew_logs?.length ? (
          <div className="grid gap-5 md:grid-cols-2">
            {coffee.brew_logs.map((brewLog) => <BrewLogCard key={brewLog.id} brewLog={brewLog} />)}
          </div>
        ) : (
          <p className="rounded-lg bg-paper p-5 text-sm text-ink/70">Ainda não há preparos públicos com este café.</p>
        )}
      </div>
    </section>
  );
}
