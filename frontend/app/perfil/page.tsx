"use client";

import { useEffect, useState } from "react";
import { apiFetch, getToken } from "@/lib/api";
import { Button } from "@/components/Button";
import { FormField, TextAreaField } from "@/components/FormField";
import { brewMethods } from "@/lib/constants";
import type { User } from "@/types/api";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [methods, setMethods] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) {
      window.location.href = "/login";
      return;
    }
    apiFetch<{ user: User }>("/api/v1/me", { token }).then(({ user }) => {
      setUser(user);
      if (user.role === "producer" && user.producer_profile) {
        setForm({
          brand_name: user.producer_profile.brand_name || "",
          story: user.producer_profile.story || "",
          region: user.producer_profile.region || "",
          instagram_url: user.producer_profile.instagram_url || "",
          whatsapp_url: user.producer_profile.whatsapp_url || "",
          website_url: user.producer_profile.website_url || ""
        });
      } else if (user.consumer_profile) {
        setForm({
          bio: user.consumer_profile.bio || "",
          experience_level: user.consumer_profile.experience_level || "beginner",
          grinder: user.consumer_profile.grinder || "",
          equipment: user.consumer_profile.equipment?.join(", ") || ""
        });
        setMethods(user.consumer_profile.preferred_methods || []);
      }
    });
  }, []);

  function setValue(key: string, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save() {
    const token = getToken();
    if (!token || !user) return;
    setMessage("");
    const path = user.role === "producer" ? "/api/v1/producer_profile" : "/api/v1/consumer_profile";
    const payload = user.role === "producer"
      ? { producer_profile: form }
      : { consumer_profile: { ...form, preferred_methods: methods, equipment: form.equipment?.split(",").map((item) => item.trim()).filter(Boolean) || [] } };
    await apiFetch(path, { method: "PATCH", token, body: JSON.stringify(payload) });
    setMessage("Perfil atualizado.");
  }

  if (!user) return <section className="mx-auto max-w-3xl px-4 py-10">Carregando...</section>;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-lg bg-paper p-6 shadow-soft">
        <h1 className="text-3xl font-bold">Perfil</h1>
        <div className="mt-6 space-y-4">
          {user.role === "producer" ? (
            <>
              <FormField label="Nome da marca" value={form.brand_name || ""} onChange={(event) => setValue("brand_name", event.target.value)} />
              <TextAreaField label="História" value={form.story || ""} onChange={(event) => setValue("story", event.target.value)} />
              <FormField label="Região" value={form.region || ""} onChange={(event) => setValue("region", event.target.value)} />
              <FormField label="Instagram" value={form.instagram_url || ""} onChange={(event) => setValue("instagram_url", event.target.value)} />
              <FormField label="WhatsApp" value={form.whatsapp_url || ""} onChange={(event) => setValue("whatsapp_url", event.target.value)} />
              <FormField label="Site" value={form.website_url || ""} onChange={(event) => setValue("website_url", event.target.value)} />
            </>
          ) : (
            <>
              <TextAreaField label="Bio" value={form.bio || ""} onChange={(event) => setValue("bio", event.target.value)} />
              <label className="block">
                <span className="text-sm font-semibold text-ink">Experiência</span>
                <select value={form.experience_level || "beginner"} onChange={(event) => setValue("experience_level", event.target.value)} className="mt-2 w-full rounded-md border border-ink/15 bg-white px-3 py-3 text-sm">
                  <option value="beginner">Iniciante</option>
                  <option value="intermediate">Intermediário</option>
                  <option value="advanced">Avançado</option>
                </select>
              </label>
              <div>
                <span className="text-sm font-semibold text-ink">Métodos</span>
                <div className="mt-2 grid gap-2 md:grid-cols-2">
                  {brewMethods.map((method) => (
                    <label key={method} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={methods.includes(method)} onChange={(event) => setMethods((current) => event.target.checked ? [...current, method] : current.filter((item) => item !== method))} />
                      {method}
                    </label>
                  ))}
                </div>
              </div>
              <FormField label="Moedor" value={form.grinder || ""} onChange={(event) => setValue("grinder", event.target.value)} />
              <FormField label="Equipamentos separados por vírgula" value={form.equipment || ""} onChange={(event) => setValue("equipment", event.target.value)} />
            </>
          )}
          {message ? <p className="text-sm text-sage">{message}</p> : null}
          <Button onClick={save}>Salvar perfil</Button>
        </div>
      </div>
    </section>
  );
}
