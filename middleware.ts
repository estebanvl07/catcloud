import { NextResponse, type NextRequest } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

const ROOT_DOMAINS = ["www", "localhost", "cat-cloud"];

const { auth } = NextAuth(authConfig);

export default auth(async function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  const hostWithoutPort = hostname.split(":")[0];
  const parts = hostWithoutPort.split(".");
  const subdomain = parts[0]?.toLowerCase() || "";

  const isRootDomain =
    ROOT_DOMAINS.includes(subdomain) || parts.length <= 1;
  const storeSlug = !isRootDomain ? subdomain : null;

  const response = NextResponse.next();

  if (storeSlug) {
    response.cookies.set("store-slug", storeSlug, {
      path: "/",
      maxAge: 60 * 60 * 24,
    });
  } else {
    response.cookies.delete("store-slug");
  }

  return response;
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
