import NextAuth from "next-auth";
import authConfig from "./auth.config";

// Keep the request proxy independent of database and password-hashing modules.
export const { auth: proxy } = NextAuth(authConfig);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/transactions/:path*",
    "/budgets/:path*",
    "/profile/:path*",
  ],
};
