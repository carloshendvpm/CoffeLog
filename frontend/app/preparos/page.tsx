import { BrewLogCard } from "@/components/BrewLogCard";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { safeApiFetch } from "@/lib/api";
import type { BrewLog, Paginated } from "@/types/api";

export default async function BrewLogsPage() {
  const response = await safeApiFetch<Paginated<"brew_logs", BrewLog[]>>("/api/v1/brew_logs", { brew_logs: [] });

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Feed de preparos" description="Receitas e resultados publicados pela comunidade." />
      {response.brew_logs.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {response.brew_logs.map((brewLog) => <BrewLogCard key={brewLog.id} brewLog={brewLog} />)}
        </div>
      ) : (
        <EmptyState title="Nenhum preparo público" description="Registre seu primeiro preparo e publique no feed." href="/preparos/novo" action="Novo preparo" />
      )}
    </section>
  );
}
