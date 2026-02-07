"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function LandingPage() {
  const [user, setUser] = useState<{ id: string } | null>(null);
  useEffect(() => {
    createClient().auth.getUser().then(({ data: { user } }) => setUser(user));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex h-14 items-center justify-between border-b px-4">
        <span className="font-semibold">Cat Cloud</span>
        <ThemeToggle />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            Catálogos para Proveedores
          </h1>
          <p className="text-muted-foreground max-w-md">
            Crea tu tienda, sube productos y deja que tus clientes naveguen tu
            catálogo. Cada tienda tiene su propio subdominio.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {user ? (
            <Button asChild size="lg">
              <Link href="/create-store">Crear mi tienda</Link>
            </Button>
          ) : (
            <>
              <Button asChild size="lg">
                <Link href="/login">Iniciar sesión</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/register">Registrarse</Link>
              </Button>
            </>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          ¿Ya tienes tienda? Accede a{" "}
          <code className="rounded bg-muted px-2 py-1">tu-tienda.tudominio.com</code>
        </p>
      </main>
    </div>
  );
}
