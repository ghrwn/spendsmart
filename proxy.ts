import NextAuth from "next-auth";
import type { NextFetchEvent, NextRequest } from "next/server";
import authConfig from "./auth.config";

// Keep the request proxy independent of database and password-hashing modules.
const { auth } = NextAuth(authConfig);

export function proxy(request: NextRequest, event: NextFetchEvent) {
  return auth(request, event);
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/transactions/:path*",
    "/budgets/:path*",
    "/profile/:path*",
  ],
};
