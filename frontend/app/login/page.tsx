"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { apiFetch, setToken } from "@/lib/api";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import type { User } from "@/types/api";

const schema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres")
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setError("");
    try {
      const response = await apiFetch<{ token: string; user: User }>("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify(data)
      });
      setToken(response.token);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao entrar");
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-lg bg-paper p-6 shadow-soft">
        <h1 className="text-3xl font-bold">Login</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <FormField label="Email" type="email" error={errors.email?.message} {...register("email")} />
          <FormField label="Senha" type="password" error={errors.password?.message} {...register("password")} />
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Entrando..." : "Entrar"}</Button>
        </form>
      </div>
    </section>
  );
}
