// Next.js 16 uses proxy.ts for request interception.
export { auth as proxy } from "./auth";

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/transactions/:path*",
    "/budgets/:path*",
    "/profile/:path*",
  ],
};
