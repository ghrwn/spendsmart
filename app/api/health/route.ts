import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const rows = await getDb().query("SELECT now() AS database_time");
    return NextResponse.json({
      status: "ok",
      database: "connected",
      checkedAt: rows[0]?.database_time,
    });
  } catch (error) {
    console.error("Database health check failed:", error);
    return NextResponse.json(
      { status: "error", database: "unavailable" },
      { status: 503 },
    );
  }
}
