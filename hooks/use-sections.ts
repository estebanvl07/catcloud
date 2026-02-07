"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function useSections(storeId: string) {
  const supabase = createClient();
  return useQuery({
    queryKey: ["sections", storeId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("sections")
        .select("*")
        .eq("store_id", storeId)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
    enabled: !!storeId,
  });
}
