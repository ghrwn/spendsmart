import { auth } from "./auth";

// Next.js 16 request proxy. The protected-path policy lives in auth.config.ts.
export const proxy = auth;

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/transactions/:path*",
    "/budgets/:path*",
    "/profile/:path*",
  ],
};
