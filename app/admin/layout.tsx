import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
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

  const session = await auth();
  if (!session?.user?.id) {
    const loginUrl = `/login?redirect=/admin&store=${storeSlug}`;
    redirect(loginUrl);
  }

  const store = await prisma.store.findUnique({
    where: { slug: storeSlug },
  });

  if (!store || store.ownerId !== session.user.id) {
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
