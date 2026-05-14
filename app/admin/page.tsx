import { prisma } from "@/lib/db";
import { getStoreSlug } from "@/lib/get-store-slug";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Layers } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function AdminDashboardPage() {
  const storeSlug = await getStoreSlug();
  if (!storeSlug) return null;

  const store = await prisma.store.findUnique({
    where: { slug: storeSlug },
  });

  if (!store) return null;

  const [productsCount, sectionsCount] = await Promise.all([
    prisma.product.count({ where: { storeId: store.id } }),
    prisma.section.count({ where: { storeId: store.id } }),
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
            <div className="text-2xl font-bold">{productsCount}</div>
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
            <div className="text-2xl font-bold">{sectionsCount}</div>
            <Button asChild variant="link" className="px-0">
              <Link href="/admin/sections">Gestionar secciones</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
