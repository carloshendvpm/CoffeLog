import Link from "next/link";
import { BookOpen } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { guideArticles } from "@/lib/guide";

export default function GuidePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Guia para iniciantes" description="Conteúdos curtos para começar a escolher, preparar e registrar café com mais clareza." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {guideArticles.map((article) => (
          <Link key={article.slug} href={`/guia/${article.slug}`} className="rounded-lg border border-ink/10 bg-paper p-5 shadow-soft hover:border-sage">
            <BookOpen className="h-6 w-6 text-sage" aria-hidden />
            <h2 className="mt-4 text-xl font-bold">{article.title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/70">{article.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
