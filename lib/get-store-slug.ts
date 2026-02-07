import { cookies } from "next/headers";

export async function getStoreSlug(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get("store-slug")?.value ?? null;
}
