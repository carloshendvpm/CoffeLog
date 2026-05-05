"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { CoffeeCard } from "@/components/CoffeeCard";
import { EmptyState } from "@/components/EmptyState";
import { apiFetch, getToken } from "@/lib/api";
import type { Coffee, ProducerProfile } from "@/types/api";

export default function MyCoffeesPage() {
  const [coffees, setCoffees] = useState<Coffee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      window.location.href = "/login";
      return;
    }
    apiFetch<{ producer_profile: ProducerProfile }>("/api/v1/producer_profile", { token })
      .then((response) => setCoffees(response.producer_profile.coffees || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <section className="mx-auto max-w-6xl px-4 py-10">Carregando...</section>;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Meus cafés</h1>
          <p className="mt-2 text-ink/70">Cafés publicados no catálogo da CoffeeLog.</p>
        </div>
        <Button href="/cafes/novo">Cadastrar café</Button>
      </div>
      {coffees.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {coffees.map((coffee) => <CoffeeCard key={coffee.id} coffee={coffee} />)}
        </div>
      ) : (
        <EmptyState title="Nenhum café cadastrado" description="Publique seu primeiro café com origem, torra, notas e link de compra." href="/cafes/novo" action="Cadastrar café" />
      )}
    </section>
  );
}
