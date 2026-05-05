"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { apiFetch, getToken } from "@/lib/api";
import { Button } from "@/components/Button";
import { BrewLogCard } from "@/components/BrewLogCard";
import { CoffeeCard } from "@/components/CoffeeCard";
import { DashboardCard } from "@/components/DashboardCard";
import type { BrewLog, Coffee, User } from "@/types/api";

type Dashboard = {
  user: User;
  recent_brew_logs: BrewLog[];
  coffees?: Coffee[];
};

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) {
      window.location.href = "/login";
      return;
    }

    apiFetch<{ dashboard: Dashboard }>("/api/v1/dashboard", { token })
      .then((response) => setDashboard(response.dashboard))
      .catch((err) => setError(err instanceof Error ? err.message : "Erro ao carregar dashboard"));
  }, []);

  if (error) return <section className="mx-auto max-w-4xl px-4 py-10 text-red-700">{error}</section>;
  if (!dashboard) return <section className="mx-auto max-w-4xl px-4 py-10">Carregando...</section>;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Olá, {dashboard.user.name}</h1>
          <p className="mt-2 text-ink/70">Seu painel para registrar preparos e gerenciar publicações.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/preparos/novo"><Plus className="h-4 w-4" /> Novo preparo</Button>
          {dashboard.user.role === "producer" ? <Button href="/cafes/novo" variant="secondary">Cadastrar café</Button> : <Button href="/cafes" variant="secondary">Ver cafés</Button>}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardCard title="Últimos preparos" action={<Button href="/meus-preparos" variant="ghost">Ver todos</Button>}>
          {dashboard.recent_brew_logs.length ? (
            <div className="space-y-4">
              {dashboard.recent_brew_logs.map((brewLog) => <BrewLogCard key={brewLog.id} brewLog={brewLog} />)}
            </div>
          ) : (
            <p className="text-sm text-ink/70">Você ainda não registrou preparos.</p>
          )}
        </DashboardCard>

        {dashboard.user.role === "producer" ? (
          <DashboardCard title="Meus cafés" action={<Button href="/meus-cafes" variant="ghost">Gerenciar</Button>}>
            {dashboard.coffees?.length ? (
              <div className="space-y-4">
                {dashboard.coffees.slice(0, 3).map((coffee) => <CoffeeCard key={coffee.id} coffee={coffee} />)}
              </div>
            ) : (
              <p className="text-sm text-ink/70">Cadastre seu primeiro café para aparecer no catálogo.</p>
            )}
          </DashboardCard>
        ) : (
          <DashboardCard title="Atalhos">
            <div className="grid gap-3">
              <Button href="/perfil" variant="ghost">Completar perfil</Button>
              <Button href="/guia" variant="ghost">Abrir guia</Button>
              <Button href="/cafes" variant="ghost">Explorar cafés</Button>
            </div>
          </DashboardCard>
        )}
      </div>
    </section>
  );
}
