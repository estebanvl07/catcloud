"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAdminProducts, createProduct, updateProduct, deleteProduct } from "@/lib/actions/products";
import { getSections } from "@/lib/actions/sections";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Pencil, Trash2 } from "lucide-react";

export function ProductsManager() {
  const store = useStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<{
    id: string;
    name: string;
    description: string;
    price: string;
    sectionId: string | null;
    isActive: boolean;
  } | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [sectionId, setSectionId] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(true);
  const queryClient = useQueryClient();

  const { data: sections = [] } = useQuery({
    queryKey: ["admin-sections", store.id],
    queryFn: () => getSections(store.id),
  });

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin-products", store.id],
    queryFn: () => getAdminProducts(store.id),
  });

  const createMutation = useMutation({
    mutationFn: () =>
      createProduct({
        storeId: store.id,
        name,
        description: description || null,
        price: parseFloat(price) || 0,
        sectionId: sectionId || null,
        isActive,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products", store.id] });
      setOpen(false);
      setName("");
      setDescription("");
      setPrice("");
      setSectionId(null);
      setIsActive(true);
    },
  });

  const updateMutation = useMutation({
    mutationFn: () => {
      if (!editing) throw new Error("No editing");
      return updateProduct(editing.id, {
        name,
        description: description || null,
        price: parseFloat(price) || 0,
        sectionId: sectionId || null,
        isActive,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products", store.id] });
      setEditing(null);
      setName("");
      setDescription("");
      setPrice("");
      setSectionId(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products", store.id] });
    },
  });

  function handleCreate() {
    if (!name.trim() || !price) return;
    createMutation.mutate();
  }

  function handleUpdate() {
    if (!editing) return;
    updateMutation.mutate();
  }

  function startEdit(p: {
    id: string;
    name: string;
    description: string | null;
    price: number;
    sectionId: string | null;
    isActive: boolean;
  }) {
    setEditing({
      id: p.id,
      name: p.name,
      description: p.description || "",
      price: String(p.price),
      sectionId: p.sectionId,
      isActive: p.isActive,
    });
    setName(p.name);
    setDescription(p.description || "");
    setPrice(String(p.price));
    setSectionId(p.sectionId);
    setIsActive(p.isActive);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Productos</h1>
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo producto
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Listado</CardTitle>
          <CardDescription>
            Gestiona los productos de tu catálogo. Sin inventario por ahora.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-16 animate-pulse rounded bg-muted" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <p className="text-muted-foreground">No hay productos. Añade el primero.</p>
          ) : (
            <ul className="space-y-2">
              {products.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <span className="font-medium">{p.name}</span>
                    <span className="ml-2 text-muted-foreground">
                      {new Intl.NumberFormat("es-ES", {
                        style: "currency",
                        currency: "MXN",
                      }).format(p.price)}
                    </span>
                    {p.sectionId && (
                      <span className="ml-2 text-xs text-muted-foreground">
                        ({sections.find((s) => s.id === p.sectionId)?.name ?? "?"})
                      </span>
                    )}
                    {!p.isActive && (
                      <span className="ml-2 text-xs text-amber-600">Inactivo</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => startEdit(p)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => deleteMutation.mutate(p.id)}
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
            <DialogTitle>Nuevo producto</DialogTitle>
            <DialogDescription>Añade un producto a tu catálogo</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Café americano"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descripción</Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Opcional"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Precio (MXN)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label>Sección</Label>
              <Select value={sectionId || "none"} onValueChange={(v) => setSectionId(v === "none" ? null : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sin sección" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Sin sección</SelectItem>
                  {sections.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="is_active"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="rounded"
              />
              <Label htmlFor="is_active">Activo (visible en catálogo)</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreate} disabled={!name.trim() || !price}>
              Crear
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editing} onOpenChange={() => setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar producto</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Nombre</Label>
              <Input
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Descripción</Label>
              <Input
                id="edit-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-price">Precio (MXN)</Label>
              <Input
                id="edit-price"
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Sección</Label>
              <Select value={sectionId || "none"} onValueChange={(v) => setSectionId(v === "none" ? null : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sin sección" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Sin sección</SelectItem>
                  {sections.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="edit-is_active"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="rounded"
              />
              <Label htmlFor="edit-is_active">Activo</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancelar
            </Button>
            <Button onClick={handleUpdate} disabled={!name.trim() || !price}>
              Guardar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
