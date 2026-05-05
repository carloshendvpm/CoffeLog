import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { findGuideArticle } from "@/lib/guide";

export default async function GuideArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = findGuideArticle(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-4xl font-bold tracking-normal">{article.title}</h1>
      <p className="mt-4 text-lg leading-8 text-ink/70">{article.summary}</p>
      <div className="mt-8 space-y-5 rounded-lg bg-paper p-6 text-base leading-8 text-ink/78 shadow-soft">
        {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="mt-8 flex gap-3">
        <Button href="/cafes" variant="secondary">Ver cafés</Button>
        <Button href="/preparos/novo" variant="ghost">Registrar preparo</Button>
      </div>
    </article>
  );
}
