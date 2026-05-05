import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold">CoffeeLog</p>
          <p className="mt-2 text-sm leading-6 text-background/70">Comunidade, registros e catálogo para cafés independentes.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-background/75">
          <Link href="/cafes">Explorar cafés</Link>
          <Link href="/produtores">Ver produtores</Link>
          <Link href="/preparos">Feed público</Link>
        </div>
        <div className="flex flex-col gap-2 text-sm text-background/75">
          <Link href="/guia">Guia para iniciantes</Link>
          <Link href="/register">Criar conta</Link>
        </div>
      </div>
    </footer>
  );
}
