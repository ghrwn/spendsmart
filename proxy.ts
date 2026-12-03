import NextAuth from "next-auth";
import authConfig from "./auth.config";

// Keep the request proxy lightweight. The credentials provider and database
// access are loaded only by the authentication handler, not the proxy.
export const { auth: proxy } = NextAuth(authConfig);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/transactions/:path*",
    "/budgets/:path*",
    "/profile/:path*",
  ],
};
