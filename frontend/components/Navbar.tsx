"use client";

import Link from "next/link";
import { Coffee, LogOut, UserCircle } from "lucide-react";
import { clearToken, getToken } from "@/lib/api";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "./Button";

export function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function syncAuthState() {
      setLoggedIn(Boolean(getToken()));
    }

    syncAuthState();
    window.addEventListener("coffelog-auth-change", syncAuthState);
    window.addEventListener("storage", syncAuthState);

    return () => {
      window.removeEventListener("coffelog-auth-change", syncAuthState);
      window.removeEventListener("storage", syncAuthState);
    };
  }, [pathname]);

  function logout() {
    clearToken();
    setLoggedIn(false);
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-foreground">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
            <Coffee className="h-5 w-5" aria-hidden />
          </span>
          CoffeeLog
        </Link>
        <div className="hidden items-center rounded-md border border-border bg-card/70 p-1 text-sm font-medium text-muted-foreground shadow-sm md:flex">
          <Link className="rounded-sm px-3 py-2 hover:bg-accent hover:text-foreground" href="/cafes">Cafés</Link>
          <Link className="rounded-sm px-3 py-2 hover:bg-accent hover:text-foreground" href="/produtores">Produtores</Link>
          <Link className="rounded-sm px-3 py-2 hover:bg-accent hover:text-foreground" href="/preparos">Preparos</Link>
          <Link className="rounded-sm px-3 py-2 hover:bg-accent hover:text-foreground" href="/guia">Guia</Link>
        </div>
        <div className="flex items-center gap-2">
          {loggedIn ? (
            <>
              <Button href="/perfil" variant="outline">
                <UserCircle className="h-4 w-4" aria-hidden />
                Perfil
              </Button>
              <button
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground hover:bg-accent"
                onClick={logout}
                title="Sair"
              >
                <LogOut className="h-5 w-5" aria-hidden />
              </button>
            </>
          ) : (
            <>
              <Button href="/login" variant="ghost">
                Login
              </Button>
              <Button href="/register" className="hidden sm:inline-flex">Criar conta</Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
