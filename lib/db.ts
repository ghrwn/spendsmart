import { neon } from "@neondatabase/serverless";

let cachedSql: ReturnType<typeof neon> | undefined;

export function getDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured. Add your Neon PostgreSQL connection string.");
  }

  cachedSql ??= neon(connectionString);
  return cachedSql;
}
