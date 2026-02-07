import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getStoreSlug } from "@/lib/get-store-slug";
import { AdminNav } from "@/components/dashboard/admin-nav";
import { StoreProvider } from "@/components/providers/store-provider";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeSlug = await getStoreSlug();
  if (!storeSlug) redirect("/");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    const loginUrl = `/login?redirect=/admin&store=${storeSlug}`;
    redirect(loginUrl);
  }

  const { data: store } = await supabase
    .from("stores")
    .select("*")
    .eq("slug", storeSlug)
    .single();

  if (!store || store.owner_id !== user.id) {
    redirect("/");
  }

  return (
    <StoreProvider store={store}>
      <div className="min-h-screen bg-background">
        <AdminNav store={store} />
        <main className="container mx-auto px-4 py-6">{children}</main>
      </div>
    </StoreProvider>
  );
}
