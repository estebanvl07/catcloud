"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/auth";

export async function getSections(storeId: string) {
  return prisma.section.findMany({
    where: { storeId },
    orderBy: { sortOrder: "asc" },
  });
}

export async function createSection(data: {
  storeId: string;
  name: string;
  slug: string;
  sortOrder: number;
}) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("No autenticado");

  const store = await prisma.store.findUnique({ where: { id: data.storeId } });
  if (!store || store.ownerId !== session.user.id) {
    throw new Error("No autorizado");
  }

  return prisma.section.create({ data });
}

export async function updateSection(
  id: string,
  data: { name: string; slug: string }
) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("No autenticado");

  const section = await prisma.section.findUnique({
    where: { id },
    include: { store: true },
  });
  if (!section || section.store.ownerId !== session.user.id) {
    throw new Error("No autorizado");
  }

  return prisma.section.update({ where: { id }, data });
}

export async function deleteSection(id: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("No autenticado");

  const section = await prisma.section.findUnique({
    where: { id },
    include: { store: true },
  });
  if (!section || section.store.ownerId !== session.user.id) {
    throw new Error("No autorizado");
  }

  return prisma.section.delete({ where: { id } });
}
