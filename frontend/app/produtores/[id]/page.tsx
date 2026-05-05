import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { CoffeeCard } from "@/components/CoffeeCard";
import { Button } from "@/components/Button";
import { safeApiFetch } from "@/lib/api";
import type { ProducerProfile } from "@/types/api";

export default async function ProducerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const response = await safeApiFetch<{ producer?: ProducerProfile }>(`/api/v1/producers/${id}`, {});
  if (!response.producer) notFound();
  const producer = response.producer;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-lg bg-paper p-6 shadow-soft md:p-8">
        <h1 className="text-4xl font-bold tracking-normal">{producer.brand_name}</h1>
        <p className="mt-2 text-ink/65">{producer.region}</p>
        <p className="mt-6 max-w-3xl text-base leading-8 text-ink/75">{producer.story}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {producer.instagram_url ? <Button href={producer.instagram_url} variant="ghost">Instagram <ExternalLink className="h-4 w-4" /></Button> : null}
          {producer.whatsapp_url ? <Button href={producer.whatsapp_url} variant="secondary">WhatsApp <ExternalLink className="h-4 w-4" /></Button> : null}
          {producer.website_url ? <Button href={producer.website_url}>Site <ExternalLink className="h-4 w-4" /></Button> : null}
        </div>
      </div>
      <h2 className="mb-4 mt-10 text-2xl font-bold">Cafés</h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {producer.coffees?.map((coffee) => <CoffeeCard key={coffee.id} coffee={coffee} />)}
      </div>
    </section>
  );
}
