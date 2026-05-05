import { ArrowRight, BookOpen, Coffee, Flame, Scale, Store, Timer, Users } from "lucide-react";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <section className="surface-grid relative border-b border-border bg-foreground text-background">
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
        <div className="relative mx-auto grid min-h-[82vh] max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-background/15 bg-background/10 px-3 py-1.5 text-sm font-semibold text-background/85 shadow-sm">
              <Coffee className="h-4 w-4" aria-hidden />
              CoffeeLog MVP
            </div>
            <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-normal md:text-7xl">CoffeeLog</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-background/78">
              Registre preparos, descubra cafés de produtores independentes e aprenda a evoluir uma xícara por vez.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/register" variant="secondary">
                Criar conta <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button href="/cafes" variant="outline" className="border-background/20 bg-background/10 text-background hover:bg-background/20">
                Explorar cafés
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <Badge>Sem checkout</Badge>
              <Badge>Links externos</Badge>
              <Badge>Feed público</Badge>
            </div>
          </div>
          <div className="rounded-lg border border-background/15 bg-background/10 p-3 shadow-lift backdrop-blur">
            <div className="rounded-md border border-border bg-card p-5 text-card-foreground shadow-soft">
              <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">Preparo publicado</p>
                  <h2 className="mt-1 text-xl font-bold">Boa Vista Natural</h2>
                </div>
                <Badge>V60</Badge>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  [Scale, "15g", "café"],
                  [Coffee, "250ml", "água"],
                  [Timer, "3:00", "tempo"]
                ].map(([Icon, value, label]) => (
                  <div key={String(label)} className="rounded-md border border-border bg-muted/50 p-3">
                    <Icon className="h-4 w-4 text-secondary" aria-hidden />
                    <p className="mt-3 text-lg font-bold">{String(value)}</p>
                    <p className="text-xs text-muted-foreground">{String(label)}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 rounded-md bg-accent p-4 text-sm leading-6 text-accent-foreground">
                Ficou doce e equilibrado. Próximo teste: moagem um pouco mais fina.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-14 md:grid-cols-3">
        <article className="rounded-lg border border-border bg-card p-6 shadow-soft">
          <div className="flex h-11 w-11 items-center justify-center rounded-md bg-accent">
            <BookOpen className="h-6 w-6 text-secondary" aria-hidden />
          </div>
          <h2 className="mt-4 text-xl font-bold">Para iniciantes</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Guias curtos para escolher café, ajustar moagem e comparar métodos básicos.</p>
          <Button href="/guia" variant="outline" className="mt-5">Abrir guia</Button>
        </article>
        <article className="rounded-lg border border-border bg-card p-6 shadow-soft">
          <div className="flex h-11 w-11 items-center justify-center rounded-md bg-accent">
            <Store className="h-6 w-6 text-secondary" aria-hidden />
          </div>
          <h2 className="mt-4 text-xl font-bold">Para produtores</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Páginas públicas para contar histórias, apresentar cafés e apontar para canais de venda.</p>
          <Button href="/produtores" variant="outline" className="mt-5">Ver produtores</Button>
        </article>
        <article className="rounded-lg border border-border bg-card p-6 shadow-soft">
          <div className="flex h-11 w-11 items-center justify-center rounded-md bg-accent">
            <Users className="h-6 w-6 text-secondary" aria-hidden />
          </div>
          <h2 className="mt-4 text-xl font-bold">Para a comunidade</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Preparos públicos ajudam outras pessoas a entender receitas, ajustes e resultados.</p>
          <Button href="/preparos" variant="outline" className="mt-5">Ver feed</Button>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid overflow-hidden rounded-lg border border-border bg-card shadow-lift md:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-primary p-8 text-primary-foreground">
            <Flame className="h-8 w-8" aria-hidden />
            <h2 className="mt-5 text-3xl font-bold tracking-normal">Catálogo simples, útil e compartilhável.</h2>
            <p className="mt-4 text-sm leading-7 text-primary-foreground/75">
              Cada café tem origem, processo, torra, notas, métodos recomendados e link externo para compra.
            </p>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-2">
            {["Produtor cadastra café", "Visitante filtra catálogo", "Usuário registra preparo", "Feed mostra resultados"].map((item) => (
              <div key={item} className="rounded-md border border-border bg-muted/50 p-4">
                <p className="text-sm font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
