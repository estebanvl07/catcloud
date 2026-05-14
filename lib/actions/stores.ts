"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/auth";

export async function getStoreBySlug(slug: string) {
  return prisma.store.findUnique({ where: { slug } });
}

export async function getStoreWithCounts(storeId: string) {
  const [productsCount, sectionsCount] = await Promise.all([
    prisma.product.count({ where: { storeId } }),
    prisma.section.count({ where: { storeId } }),
  ]);
  return { productsCount, sectionsCount };
}

export async function createStore(data: { name: string; slug: string }) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("No autenticado");

  return prisma.store.create({
    data: {
      name: data.name,
      slug: data.slug,
      ownerId: session.user.id,
    },
  });
}

export async function updateStore(
  storeId: string,
  data: { name?: string; description?: string | null; whatsappPhone?: string | null }
) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("No autenticado");

  const store = await prisma.store.findUnique({ where: { id: storeId } });
  if (!store || store.ownerId !== session.user.id) {
    throw new Error("No autorizado");
  }

  return prisma.store.update({ where: { id: storeId }, data });
}
