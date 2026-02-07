import { createClient } from "@/lib/supabase/server";
import { getStoreSlug } from "@/lib/get-store-slug";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Layers } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function AdminDashboardPage() {
  const storeSlug = await getStoreSlug();
  if (!storeSlug) return null;

  const supabase = await createClient();
  const { data: store } = await supabase
    .from("stores")
    .select("*")
    .eq("slug", storeSlug)
    .single();

  if (!store) return null;

  const [{ count: productsCount }, { count: sectionsCount }] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }).eq("store_id", store.id),
    supabase.from("sections").select("*", { count: "exact", head: true }).eq("store_id", store.id),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Productos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{productsCount ?? 0}</div>
            <Button asChild variant="link" className="px-0">
              <Link href="/admin/products">Gestionar productos</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Secciones</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sectionsCount ?? 0}</div>
            <Button asChild variant="link" className="px-0">
              <Link href="/admin/sections">Gestionar secciones</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
