"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Package, Layers, Settings, Store, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { createClient } from "@/lib/supabase/client";
import type { Store as StoreType } from "@/types/database";

export function AdminNav({ store }: { store: StoreType }) {
  const pathname = usePathname();
  const navItems = [
    { href: "/admin", label: "Dashboard", icon: Store },
    { href: "/admin/products", label: "Productos", icon: Package },
    { href: "/admin/sections", label: "Secciones", icon: Layers },
    { href: "/admin/settings", label: "Configuración", icon: Settings },
  ];

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="font-semibold">
            {store.name}
          </Link>
          <nav className="flex gap-2">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href}>
                <Button
                  variant={pathname === href ? "secondary" : "ghost"}
                  size="sm"
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {label}
                </Button>
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Salir
          </Button>
        </div>
      </div>
    </header>
  );
}
