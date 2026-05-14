"use client";

import { StoreProvider } from "@/components/providers/store-provider";
import { CatalogView } from "@/components/catalog/catalog-view";
import type { Store } from "@prisma/client";

export function StoreCatalogPage({ store }: { store: Store }) {
  return (
    <StoreProvider store={store}>
      <CatalogView />
    </StoreProvider>
  );
}
