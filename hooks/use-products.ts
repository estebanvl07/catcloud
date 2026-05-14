"use client";

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/actions/products";

export function useProducts(storeId: string, sectionId?: string | null) {
  return useQuery({
    queryKey: ["products", storeId, sectionId],
    queryFn: () => getProducts(storeId, sectionId),
    enabled: !!storeId,
  });
}
