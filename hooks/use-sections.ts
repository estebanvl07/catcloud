"use client";

import { useQuery } from "@tanstack/react-query";
import { getSections } from "@/lib/actions/sections";

export function useSections(storeId: string) {
  return useQuery({
    queryKey: ["sections", storeId],
    queryFn: () => getSections(storeId),
    enabled: !!storeId,
  });
}
