"use client";

import { useState } from "react";
import { useStore } from "@/components/providers/store-provider";
import { CartProvider } from "@/components/catalog/cart-context";
import { useProducts } from "@/hooks/use-products";
import { useSections } from "@/hooks/use-sections";
import { ProductGrid } from "@/components/catalog/product-grid";
import { ProductFilters } from "@/components/catalog/product-filters";
import { CartButton } from "@/components/catalog/cart-button";
import { ThemeToggle } from "@/components/theme-toggle";

export function CatalogView() {
  const store = useStore();
  const [sectionId, setSectionId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const { data: products = [], isLoading } = useProducts(store.id, sectionId);
  const { data: sections = [] } = useSections(store.id);

  const filteredProducts = search
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          (p.description?.toLowerCase().includes(search.toLowerCase()) ?? false)
      )
    : products;

  return (
    <CartProvider>
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-semibold">{store.name}</h1>
          <div className="flex items-center gap-2">
            <CartButton />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-col gap-6 lg:flex-row">
          <aside className="w-full lg:w-64 shrink-0">
            <ProductFilters
              sections={sections}
              selectedSectionId={sectionId}
              onSectionChange={setSectionId}
              search={search}
              onSearchChange={setSearch}
            />
          </aside>
          <div className="flex-1">
            <ProductGrid products={filteredProducts} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
    </CartProvider>
  );
}
