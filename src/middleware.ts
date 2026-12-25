import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE_NAME } from "@/lib/auth/constants";

const PROTECTED_PAGE_PREFIXES = [
  "/capital",
  "/banking",
  "/mortgage",
  "/dashboard",
  "/documents",
];

const PUBLIC_API_PREFIXES = ["/api/auth/login"];

function isProtectedPage(pathname: string): boolean {
  return PROTECTED_PAGE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function isProtectedApi(pathname: string): boolean {
  if (!pathname.startsWith("/api/")) return false;
  return !PUBLIC_API_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (isProtectedPage(pathname) && !token) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  if (isProtectedApi(pathname) && !token) {
    return NextResponse.json(
      { error: { message: "No autenticado" } },
      { status: 401 },
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/capital/:path*",
    "/banking/:path*",
    "/mortgage/:path*",
    "/dashboard/:path*",
    "/documents/:path*",
    "/api/:path*",
  ],
};