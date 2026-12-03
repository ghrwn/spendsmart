import type { NextAuthConfig } from "next-auth";

const protectedPaths = ["/dashboard", "/transactions", "/budgets", "/profile"];

const authConfig = {
  pages: { signIn: "/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
  callbacks: {
    authorized({ auth, request }) {
      const pathname = request.nextUrl.pathname;
      const isProtected = protectedPaths.some(
        (path) => pathname === path || pathname.startsWith(path + "/"),
      );
      return !isProtected || Boolean(auth?.user);
    },
  },
  providers: [],
} satisfies NextAuthConfig;

export default authConfig;
