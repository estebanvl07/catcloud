import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Domains that indicate main/root app (no store subdomain)
const ROOT_DOMAINS = ["www", "localhost", "cat-cloud"];

export async function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  const hostWithoutPort = hostname.split(":")[0];
  const parts = hostWithoutPort.split(".");
  const subdomain = parts[0]?.toLowerCase() || "";

  // Determine store slug: use subdomain if it's a store, else null (root app)
  const isRootDomain =
    ROOT_DOMAINS.includes(subdomain) || parts.length <= 1;
  const storeSlug = !isRootDomain ? subdomain : null;

  // Update Supabase session (refresh tokens)
  const response = await updateSession(request);

  // Pass store slug to app via cookie (readable by server components)
  if (storeSlug) {
    response.cookies.set("store-slug", storeSlug, {
      path: "/",
      maxAge: 60 * 60 * 24, // 24h
    });
  } else {
    response.cookies.delete("store-slug");
  }

  // Protect /admin/* : require auth and must be store owner on this subdomain
  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");
  if (isAdminRoute && storeSlug) {
    // Auth check happens in layout - middleware just passes through
    // Redirect to login if no session (handled in layout for flexibility)
    const redirectUrl = new URL("/login", request.url);
    redirectUrl.searchParams.set("redirect", request.nextUrl.pathname);
    redirectUrl.searchParams.set("store", storeSlug);
    // We'll let the request through; the admin layout will redirect if unauthed
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
