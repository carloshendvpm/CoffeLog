import { CoffeeCard } from "@/components/CoffeeCard";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { brewMethods, roastLevels } from "@/lib/constants";
import { safeApiFetch } from "@/lib/api";
import type { Coffee, Paginated, ProducerProfile } from "@/types/api";

export default async function CafesPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const query = new URLSearchParams();
  ["method", "roast_level", "region", "producer_id"].forEach((key) => {
    if (params[key]) query.set(key, params[key] as string);
  });

  const coffees = await safeApiFetch<Paginated<"coffees", Coffee[]>>(`/api/v1/coffees?${query.toString()}`, { coffees: [] });
  const producers = await safeApiFetch<Paginated<"producers", ProducerProfile[]>>("/api/v1/producers", { producers: [] });

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Catálogo de cafés" description="Cafés cadastrados por produtores e torrefações independentes." />
      <form className="mb-8 grid gap-3 rounded-lg bg-paper p-4 shadow-soft md:grid-cols-4">
        <select name="method" defaultValue={params.method || ""} className="rounded-md border border-ink/15 bg-white px-3 py-3 text-sm">
          <option value="">Método</option>
          {brewMethods.map((method) => <option key={method}>{method}</option>)}
        </select>
        <select name="roast_level" defaultValue={params.roast_level || ""} className="rounded-md border border-ink/15 bg-white px-3 py-3 text-sm">
          <option value="">Torra</option>
          {roastLevels.map((roast) => <option key={roast.value} value={roast.value}>{roast.label}</option>)}
        </select>
        <input name="region" defaultValue={params.region || ""} placeholder="Região" className="rounded-md border border-ink/15 bg-white px-3 py-3 text-sm" />
        <select name="producer_id" defaultValue={params.producer_id || ""} className="rounded-md border border-ink/15 bg-white px-3 py-3 text-sm">
          <option value="">Produtor</option>
          {producers.producers.map((producer) => <option key={producer.id} value={producer.id}>{producer.brand_name}</option>)}
        </select>
        <button className="rounded-md bg-ink px-4 py-3 text-sm font-semibold text-paper md:col-span-4">Filtrar</button>
      </form>
      {coffees.coffees.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {coffees.coffees.map((coffee) => <CoffeeCard key={coffee.id} coffee={coffee} />)}
        </div>
      ) : (
        <EmptyState title="Nenhum café encontrado" description="Ajuste os filtros ou cadastre um café como produtor." href="/cafes/novo" action="Cadastrar café" />
      )}
    </section>
  );
}
