"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/auth";

export async function getProducts(storeId: string, sectionId?: string | null) {
  return prisma.product.findMany({
    where: {
      storeId,
      isActive: true,
      ...(sectionId ? { sectionId } : {}),
    },
    include: { images: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getAdminProducts(storeId: string) {
  return prisma.product.findMany({
    where: { storeId },
    include: { images: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function createProduct(data: {
  storeId: string;
  name: string;
  description?: string | null;
  price: number;
  sectionId?: string | null;
  isActive?: boolean;
}) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("No autenticado");

  const store = await prisma.store.findUnique({ where: { id: data.storeId } });
  if (!store || store.ownerId !== session.user.id) {
    throw new Error("No autorizado");
  }

  return prisma.product.create({ data });
}

export async function updateProduct(
  id: string,
  data: {
    name?: string;
    description?: string | null;
    price?: number;
    sectionId?: string | null;
    isActive?: boolean;
  }
) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("No autenticado");

  const product = await prisma.product.findUnique({
    where: { id },
    include: { store: true },
  });
  if (!product || product.store.ownerId !== session.user.id) {
    throw new Error("No autorizado");
  }

  return prisma.product.update({ where: { id }, data });
}

export async function deleteProduct(id: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("No autenticado");

  const product = await prisma.product.findUnique({
    where: { id },
    include: { store: true },
  });
  if (!product || product.store.ownerId !== session.user.id) {
    throw new Error("No autorizado");
  }

  return prisma.product.delete({ where: { id } });
}
