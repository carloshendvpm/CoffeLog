import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { ProducerCard } from "@/components/ProducerCard";
import { safeApiFetch } from "@/lib/api";
import type { Paginated, ProducerProfile } from "@/types/api";

export default async function ProducersPage() {
  const response = await safeApiFetch<Paginated<"producers", ProducerProfile[]>>("/api/v1/producers", { producers: [] });

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Produtores e torrefações" description="Conheça marcas independentes, histórias e cafés disponíveis." />
      {response.producers.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {response.producers.map((producer) => <ProducerCard key={producer.id} producer={producer} />)}
        </div>
      ) : (
        <EmptyState title="Nenhum produtor cadastrado" description="Crie uma conta como produtor para publicar sua página." href="/register" action="Criar conta" />
      )}
    </section>
  );
}
