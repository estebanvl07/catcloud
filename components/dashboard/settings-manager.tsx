"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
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
import { MessageCircle } from "lucide-react";

export function SettingsManager() {
  const store = useStore();
  const [whatsappPhone, setWhatsappPhone] = useState(
    store.whatsapp_phone || ""
  );
  const [name, setName] = useState(store.name);
  const [description, setDescription] = useState(store.description || "");
  const queryClient = useQueryClient();
  const supabase = createClient();

  const updateMutation = useMutation({
    mutationFn: async (payload: {
      name?: string;
      description?: string | null;
      whatsapp_phone?: string | null;
    }) => {
      const { error } = await supabase
        .from("stores")
        .update(payload)
        .eq("id", store.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-sections", store.id] });
    },
  });

  function handleSave() {
    const phone = whatsappPhone.trim()
      ? whatsappPhone.replace(/\D/g, "")
      : null;
    updateMutation.mutate({
      name,
      description: description || null,
      whatsapp_phone: phone,
    });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Configuración</h1>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            WhatsApp
          </CardTitle>
          <CardDescription>
            Configura el número de WhatsApp para que los clientes puedan enviar
            su pedido desde el carrito. Incluye código de país (ej: 5215512345678
            para México).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="whatsapp">Número WhatsApp</Label>
            <Input
              id="whatsapp"
              type="tel"
              placeholder="5215512345678"
              value={whatsappPhone}
              onChange={(e) => setWhatsappPhone(e.target.value)}
            />
          </div>
          <Button onClick={handleSave} disabled={updateMutation.isPending}>
            {updateMutation.isPending ? "Guardando..." : "Guardar"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Información de la tienda</CardTitle>
          <CardDescription>
            Nombre y descripción que verán los clientes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mi Tienda"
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
          <Button onClick={handleSave} disabled={updateMutation.isPending}>
            {updateMutation.isPending ? "Guardando..." : "Guardar"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
