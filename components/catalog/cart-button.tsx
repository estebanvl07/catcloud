"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "./cart-context";
import { useStore } from "@/components/providers/store-provider";

function formatPrice(price: number) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "MXN",
  }).format(price);
}

export function CartButton() {
  const { items, removeItem, updateQuantity, clearCart, totalItems } = useCart();
  const store = useStore();
  const [open, setOpen] = useState(false);

  const total = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const whatsappPhone = store.whatsapp_phone?.replace(/\D/g, "") || "";

  const buildWhatsAppMessage = () => {
    const lines = items.map(
      (i) => `• ${i.name} x${i.quantity} - ${formatPrice(i.price * i.quantity)}`
    );
    return `Hola, me interesan estos productos de ${store.name}:\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(total)}`;
  };

  const handleSendWhatsApp = () => {
    if (!whatsappPhone) return;
    const text = encodeURIComponent(buildWhatsAppMessage());
    const url = `https://wa.me/${whatsappPhone}?text=${text}`;
    window.open(url, "_blank");
    clearCart();
    setOpen(false);
  };

  return (
    <div className="relative">
      <Button variant="outline" size="icon" onClick={() => setOpen(!open)}>
        <ShoppingCart className="h-5 w-5" />
        {totalItems > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
            {totalItems}
          </span>
        )}
      </Button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-lg border bg-popover p-4 shadow-lg">
            <h3 className="font-semibold">Carrito</h3>
            {items.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">
                El carrito está vacío
              </p>
            ) : (
              <>
                <ul className="mt-2 max-h-48 space-y-2 overflow-y-auto">
                  {items.map((i) => (
                    <li
                      key={i.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="truncate">
                        {i.name} x{i.quantity}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          className="rounded px-1 hover:bg-muted"
                          onClick={() =>
                            updateQuantity(i.id, Math.max(1, i.quantity - 1))
                          }
                        >
                          -
                        </button>
                        <span>{i.quantity}</span>
                        <button
                          className="rounded px-1 hover:bg-muted"
                          onClick={() => updateQuantity(i.id, i.quantity + 1)}
                        >
                          +
                        </button>
                        <button
                          className="ml-1 text-destructive hover:underline"
                          onClick={() => removeItem(i.id)}
                        >
                          Quitar
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 font-semibold">Total: {formatPrice(total)}</p>
                {whatsappPhone ? (
                  <Button
                    className="mt-3 w-full bg-green-600 hover:bg-green-700"
                    onClick={handleSendWhatsApp}
                  >
                    Enviar por WhatsApp
                  </Button>
                ) : (
                  <p className="mt-2 text-xs text-muted-foreground">
                    La tienda no tiene WhatsApp configurado
                  </p>
                )}
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
