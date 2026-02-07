"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function useProducts(storeId: string, sectionId?: string | null) {
  const supabase = createClient();
  return useQuery({
    queryKey: ["products", storeId, sectionId],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select("*, product_images(*)")
        .eq("store_id", storeId)
        .eq("is_active", true)
        .order("created_at", { ascending: false });
      if (sectionId) {
        query = query.eq("section_id", sectionId);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
    enabled: !!storeId,
  });
}
