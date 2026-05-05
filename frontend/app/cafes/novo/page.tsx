"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { apiFetch, getToken } from "@/lib/api";
import { Button } from "@/components/Button";
import { FormField, TextAreaField } from "@/components/FormField";
import { brewMethods } from "@/lib/constants";

const schema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  region: z.string().optional(),
  variety: z.string().optional(),
  process: z.enum(["natural", "washed", "honey", "other"]),
  roast_level: z.enum(["light", "medium", "dark"]),
  tasting_notes: z.string().optional(),
  recommended_methods: z.array(z.string()).min(1),
  price_cents: z.coerce.number().optional(),
  purchase_url: z.string().url().optional().or(z.literal("")),
  image_url: z.string().url().optional().or(z.literal(""))
});

type FormData = z.infer<typeof schema>;

export default function NewCoffeePage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { process: "natural", roast_level: "medium", recommended_methods: ["V60"] }
  });
  const selectedMethods = watch("recommended_methods") || [];

  async function onSubmit(data: FormData) {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    setError("");
    try {
      const response = await apiFetch<{ coffee: { id: number } }>("/api/v1/coffees", {
        method: "POST",
        token,
        body: JSON.stringify({
          coffee: {
            ...data,
            tasting_notes: data.tasting_notes?.split(",").map((item) => item.trim()).filter(Boolean) || [],
            price_cents: data.price_cents || undefined
          }
        })
      });
      router.push(`/cafes/${response.coffee.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao cadastrar café");
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-lg bg-paper p-6 shadow-soft">
        <h1 className="text-3xl font-bold">Novo café</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <FormField label="Nome do café" error={errors.name?.message} {...register("name")} />
          <TextAreaField label="Descrição" {...register("description")} />
          <FormField label="Região/origem" {...register("region")} />
          <FormField label="Variedade" {...register("variety")} />
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block"><span className="text-sm font-semibold">Processo</span><select {...register("process")} className="mt-2 w-full rounded-md border border-ink/15 bg-white px-3 py-3 text-sm"><option value="natural">Natural</option><option value="washed">Lavado</option><option value="honey">Honey</option><option value="other">Outro</option></select></label>
            <label className="block"><span className="text-sm font-semibold">Torra</span><select {...register("roast_level")} className="mt-2 w-full rounded-md border border-ink/15 bg-white px-3 py-3 text-sm"><option value="light">Clara</option><option value="medium">Média</option><option value="dark">Escura</option></select></label>
          </div>
          <FormField label="Notas sensoriais separadas por vírgula" {...register("tasting_notes")} />
          <div>
            <span className="text-sm font-semibold">Métodos recomendados</span>
            <div className="mt-2 grid gap-2 md:grid-cols-2">
              {brewMethods.map((method) => (
                <label key={method} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={selectedMethods.includes(method)} onChange={(event) => setValue("recommended_methods", event.target.checked ? [...selectedMethods, method] : selectedMethods.filter((item) => item !== method))} />
                  {method}
                </label>
              ))}
            </div>
          </div>
          <FormField label="Preço em centavos" type="number" {...register("price_cents")} />
          <FormField label="Link externo de compra" {...register("purchase_url")} />
          <FormField label="URL da imagem" {...register("image_url")} />
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Salvando..." : "Cadastrar café"}</Button>
        </form>
      </div>
    </section>
  );
}
