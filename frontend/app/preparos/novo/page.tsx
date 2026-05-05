"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { apiFetch, getToken } from "@/lib/api";
import { Button } from "@/components/Button";
import { FormField, TextAreaField } from "@/components/FormField";
import { brewMethods } from "@/lib/constants";
import type { Coffee, Paginated } from "@/types/api";

const schema = z.object({
  coffee_id: z.string().optional(),
  custom_coffee_name: z.string().optional(),
  method: z.string().min(1),
  coffee_grams: z.coerce.number().positive(),
  water_ml: z.coerce.number().int().positive(),
  grind_size: z.string().optional(),
  water_temperature: z.coerce.number().int().optional(),
  brew_time_seconds: z.coerce.number().int().optional(),
  notes: z.string().optional(),
  rating: z.coerce.number().int().min(1).max(5),
  visibility: z.enum(["public", "private"])
});

type FormData = z.infer<typeof schema>;

export default function NewBrewLogPage() {
  const router = useRouter();
  const [coffees, setCoffees] = useState<Coffee[]>([]);
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { method: "V60", rating: 4, visibility: "public" }
  });

  useEffect(() => {
    apiFetch<Paginated<"coffees", Coffee[]>>("/api/v1/coffees").then((response) => setCoffees(response.coffees)).catch(() => setCoffees([]));
  }, []);

  async function onSubmit(data: FormData) {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    setError("");
    try {
      const response = await apiFetch<{ brew_log: { id: number } }>("/api/v1/brew_logs", {
        method: "POST",
        token,
        body: JSON.stringify({
          brew_log: {
            ...data,
            coffee_id: data.coffee_id ? Number(data.coffee_id) : undefined,
            water_temperature: data.water_temperature || undefined,
            brew_time_seconds: data.brew_time_seconds || undefined
          }
        })
      });
      router.push(`/preparos/${response.brew_log.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao registrar preparo");
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-lg bg-paper p-6 shadow-soft">
        <h1 className="text-3xl font-bold">Novo preparo</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold">Café cadastrado</span>
            <select {...register("coffee_id")} className="mt-2 w-full rounded-md border border-ink/15 bg-white px-3 py-3 text-sm">
              <option value="">Usar nome manual</option>
              {coffees.map((coffee) => <option key={coffee.id} value={coffee.id}>{coffee.name}</option>)}
            </select>
          </label>
          <FormField label="Nome manual do café" {...register("custom_coffee_name")} />
          <label className="block"><span className="text-sm font-semibold">Método</span><select {...register("method")} className="mt-2 w-full rounded-md border border-ink/15 bg-white px-3 py-3 text-sm">{brewMethods.map((method) => <option key={method}>{method}</option>)}</select></label>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField label="Café em gramas" type="number" step="0.1" error={errors.coffee_grams?.message} {...register("coffee_grams")} />
            <FormField label="Água em ml" type="number" error={errors.water_ml?.message} {...register("water_ml")} />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <FormField label="Moagem" {...register("grind_size")} />
            <FormField label="Temperatura" type="number" {...register("water_temperature")} />
            <FormField label="Tempo total em segundos" type="number" {...register("brew_time_seconds")} />
          </div>
          <TextAreaField label="Comentário" {...register("notes")} />
          <div className="grid gap-4 md:grid-cols-2">
            <FormField label="Nota pessoal" type="number" min="1" max="5" error={errors.rating?.message} {...register("rating")} />
            <label className="block"><span className="text-sm font-semibold">Visibilidade</span><select {...register("visibility")} className="mt-2 w-full rounded-md border border-ink/15 bg-white px-3 py-3 text-sm"><option value="public">Público</option><option value="private">Privado</option></select></label>
          </div>
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Salvando..." : "Registrar preparo"}</Button>
        </form>
      </div>
    </section>
  );
}
