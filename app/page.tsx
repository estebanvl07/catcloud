import { getStoreSlug } from "@/lib/get-store-slug";
import { createClient } from "@/lib/supabase/server";
import { StoreCatalogPage } from "@/components/catalog/store-catalog-page";
import { LandingPage } from "@/components/landing/landing-page";

export default async function HomePage() {
  const storeSlug = await getStoreSlug();
  if (!storeSlug) {
    return <LandingPage />;
  }

  const supabase = await createClient();
  const { data: store, error } = await supabase
    .from("stores")
    .select("*")
    .eq("slug", storeSlug)
    .single();

  if (error || !store) {
    return <LandingPage />;
  }

  return <StoreCatalogPage store={store} />;
}
