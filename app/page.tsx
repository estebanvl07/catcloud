import { getStoreSlug } from "@/lib/get-store-slug";
import { prisma } from "@/lib/db";
import { StoreCatalogPage } from "@/components/catalog/store-catalog-page";
import { LandingPage } from "@/components/landing/landing-page";

export default async function HomePage() {
  const storeSlug = await getStoreSlug();
  if (!storeSlug) {
    return <LandingPage />;
  }

  const store = await prisma.store.findUnique({
    where: { slug: storeSlug },
  });

  if (!store) {
    return <LandingPage />;
  }

  return <StoreCatalogPage store={store} />;
}
