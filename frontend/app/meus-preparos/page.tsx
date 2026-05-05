"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { BrewLogCard } from "@/components/BrewLogCard";
import { EmptyState } from "@/components/EmptyState";
import { apiFetch, getToken } from "@/lib/api";
import type { BrewLog, Paginated } from "@/types/api";

export default function MyBrewLogsPage() {
  const [brewLogs, setBrewLogs] = useState<BrewLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      window.location.href = "/login";
      return;
    }
    apiFetch<Paginated<"brew_logs", BrewLog[]>>("/api/v1/my/brew_logs", { token })
      .then((response) => setBrewLogs(response.brew_logs))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <section className="mx-auto max-w-6xl px-4 py-10">Carregando...</section>;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Meus preparos</h1>
          <p className="mt-2 text-ink/70">Histórico público e privado dos seus registros.</p>
        </div>
        <Button href="/preparos/novo">Novo preparo</Button>
      </div>
      {brewLogs.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {brewLogs.map((brewLog) => <BrewLogCard key={brewLog.id} brewLog={brewLog} />)}
        </div>
      ) : (
        <EmptyState title="Sem preparos" description="Registre sua próxima receita para criar histórico." href="/preparos/novo" action="Novo preparo" />
      )}
    </section>
  );
}
