import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { z } from "zod";
import { getDb } from "@/lib/db";
import authConfig from "./auth.config";

const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(72),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "SpendSmart account",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const rows = await getDb().query(
          "SELECT id::text AS id, full_name, email, password_hash FROM users WHERE lower(email) = lower($1) LIMIT 1",
          [parsed.data.email],
        );

        const user = rows[0];
        if (!user) return null;

        const passwordMatches = await compare(
          parsed.data.password,
          String(user.password_hash),
        );
        if (!passwordMatches) return null;

        return {
          id: String(user.id),
          name: String(user.full_name),
          email: String(user.email),
        };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id ?? token.sub ?? "");
      }
      return session;
    },
  },
});
