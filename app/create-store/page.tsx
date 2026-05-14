"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { createStore } from "@/lib/actions/stores";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function CreateStorePage() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  function handleNameChange(value: string) {
    setName(value);
    if (!slug || slug === slugify(name)) {
      setSlug(slugify(value));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!session?.user) {
      setError("Debes iniciar sesión para crear una tienda");
      return;
    }

    setLoading(true);
    const finalSlug = slugify(slug) || slugify(name);
    if (!finalSlug) {
      setError("El slug no puede estar vacío");
      setLoading(false);
      return;
    }

    try {
      await createStore({ name: name || "Mi Tienda", slug: finalSlug });

      if (typeof window !== "undefined") {
        const parts = window.location.hostname.split(".");
        parts[0] = finalSlug;
        window.location.href = `${window.location.protocol}//${parts.join(".")}/admin`;
      } else {
        router.push("/admin");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al crear la tienda";
      if (message.includes("Unique constraint")) {
        setError("Ese slug ya está en uso. Elige otro.");
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Crear tu tienda</CardTitle>
          <CardDescription>
            El slug será tu subdominio. Ej: mi-tienda → mi-tienda.tudominio.com
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="name">Nombre de la tienda</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Mi Tienda"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug (subdominio)</Label>
              <Input
                id="slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="mi-tienda"
              />
              <p className="text-xs text-muted-foreground">
                Solo letras minúsculas, números y guiones
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creando..." : "Crear tienda"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
