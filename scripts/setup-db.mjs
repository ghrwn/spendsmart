import nextEnv from "@next/env";
import { Pool } from "@neondatabase/serverless";
import { readFile } from "node:fs/promises";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is missing. Connect Neon to Vercel or pull your environment with `vercel env pull .env.local`.");
  process.exit(1);
}

const pool = new Pool({ connectionString });

try {
  const schema = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");
  await pool.query(schema);
  console.log("SpendSmart database schema applied successfully.");
} catch (error) {
  console.error("Failed to apply the SpendSmart schema:", error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
