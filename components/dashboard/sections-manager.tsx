"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getSections, createSection, updateSection, deleteSection } from "@/lib/actions/sections";
import { useStore } from "@/components/providers/store-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2 } from "lucide-react";

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function SectionsManager() {
  const store = useStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<{ id: string; name: string } | null>(null);
  const [name, setName] = useState("");
  const queryClient = useQueryClient();

  const { data: sections = [], isLoading } = useQuery({
    queryKey: ["admin-sections", store.id],
    queryFn: () => getSections(store.id),
  });

  const createMutation = useMutation({
    mutationFn: (payload: { name: string; slug: string }) =>
      createSection({
        storeId: store.id,
        name: payload.name,
        slug: payload.slug,
        sortOrder: sections.length,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-sections", store.id] });
      setOpen(false);
      setName("");
    },
  });

  const updateMut = useMutation({
    mutationFn: ({ id, name, slug }: { id: string; name: string; slug: string }) =>
      updateSection(id, { name, slug }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-sections", store.id] });
      setEditing(null);
      setName("");
    },
  });

  const deleteMut = useMutation({
    mutationFn: (id: string) => deleteSection(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-sections", store.id] });
    },
  });

  function handleCreate() {
    const slug = slugify(name);
    if (!name || !slug) return;
    createMutation.mutate({ name, slug });
  }

  function handleUpdate() {
    if (!editing || !name) return;
    const slug = slugify(name);
    updateMut.mutate({ id: editing.id, name, slug });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Secciones</h1>
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nueva sección
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Listado</CardTitle>
          <CardDescription>
            Organiza tu catálogo en secciones para que los clientes filtren más fácil
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 animate-pulse rounded bg-muted" />
              ))}
            </div>
          ) : sections.length === 0 ? (
            <p className="text-muted-foreground">No hay secciones. Crea una para empezar.</p>
          ) : (
            <ul className="space-y-2">
              {sections.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <span className="font-medium">{s.name}</span>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditing({ id: s.id, name: s.name });
                        setName(s.name);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => deleteMut.mutate(s.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nueva sección</DialogTitle>
            <DialogDescription>
              El slug se genera automáticamente a partir del nombre
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Bebidas"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreate} disabled={!name.trim()}>
              Crear
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editing} onOpenChange={() => setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar sección</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Nombre</Label>
              <Input
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Bebidas"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancelar
            </Button>
            <Button onClick={handleUpdate} disabled={!name.trim()}>
              Guardar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
